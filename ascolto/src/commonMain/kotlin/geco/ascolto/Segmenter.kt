package geco.ascolto

import geco.musica.A4_HZ
import geco.musica.Pitch
import kotlin.math.abs
import kotlin.math.log2
import kotlin.math.roundToInt

/**
 * One note the app heard, not yet judged (GLOSSARY: Note event).
 * [cents] is the offset of the confirming frames' median from [pitch], in −50..+50.
 * [onsetHop] is the hop of the onset that opened the note, on the pipeline's hop clock; Reaction time uses it.
 * [replacesLast] means the previous event was this same note, read too high (see `octaveFixMs`).
 * [confidence] is the mean YIN confidence (1 − d′) of the frames that confirmed the note.
 */
data class NoteEvent(val pitch: Pitch, val cents: Double, val onsetHop: Int, val confidence: Double, val replacesLast: Boolean = false)

/**
 * The hybrid segmenter (ADR 0004): an onset opens a window,
 * a stable pitch confirms and labels it, and a level gate bounds it.
 *
 * - Calibration: the first `calibrationMs` of hops only feed the noise floor and never emit.
 * - Gate: opens at noise floor + `gateOpenMarginDb`, closes after `gateCloseHoldMs` below floor + `gateCloseMarginDb`.
 *   The floor follows idle hops only.
 * - Onset: the gate opening, or an online spectral-flux peak. While a note sounds (Held or Tail), a flux peak
 *   counts only when the level rises by `repluckRiseDb` within the next 2 hops (re-pluck of the same Pitch).
 *   Onsets closer than `minIoiMs` to the previous one are ignored.
 * - Pending: skip `attackSkipMs`, then emit when the last `confirmFrames` pitched frames lie within
 *   `confirmSpreadCents`; give up after `pendingTimeoutMs`.
 * - Held: sustain is ignored; a drop of `releaseDropDb` below the note's peak releases it; legato emits a
 *   different Pitch stable for `legatoConfirmMs`, except jumps in `legatoIgnoredJumpSemitones`.
 *
 * A frame is pitched when YIN found an in-range f0 and its confidence is at least `pitchedMinConfidence`;
 * YIN's own threshold is not used (ADR 0004).
 * A new pipeline means a new Segmenter: that is how calibration restarts.
 * Not thread-safe: one instance per analysis thread.
 */
class Segmenter(private val config: PipelineConfig) {
    private sealed interface State {
        /** Gate closed, or open with no onset yet. Only here does the noise floor follow the level. */
        data object Idle : State

        /** Gate open, no note: only an onset starts one, so decays and sympathetic resonance never become notes. */
        data object Tail : State

        class Pending(val onsetHop: Int, var peakDb: Double) : State {
            val pitchedFrames = ArrayList<Frame>()

            /** The pitch is known but still wavers: from here on only a re-pluck moves the onset. */
            var confirmed = false
        }

        class Held(val pitch: Pitch, var peakDb: Double, val onsetHop: Int, val emittedHop: Int) : State {
            val lower = ArrayList<Frame>()
            var legato: LegatoCandidate? = null
        }
    }

    private class LegatoCandidate(val midi: Int, val startHop: Int) {
        val frames = ArrayList<Frame>()
    }

    private val calibrationHops = config.hops(config.calibrationMs)
    private val gateCloseHoldHops = config.hops(config.gateCloseHoldMs)
    private val minIoiHops = config.hops(config.minIoiMs)
    private val attackSkipHops = config.hops(config.attackSkipMs)
    private val pendingTimeoutHops = config.hops(config.pendingTimeoutMs)
    private val octaveFixHops = config.hops(config.octaveFixMs)
    private val legatoConfirmHops = config.hops(config.legatoConfirmMs)

    /** Recent frames, oldest first: enough for the flux mean over fluxW3 + 1 hops and the re-pluck look-ahead. */
    private val recent = ArrayDeque<Frame>()
    private val recentCapacity = maxOf(config.fluxW3 + 1, REPLUCK_LOOKAHEAD_HOPS + 2)

    private var noiseFloor = NoiseFloor(config)
    private var state: State = State.Idle
    private var gateOpen = false
    private var hopsBelowClose = 0
    private var lastOnsetHop = Int.MIN_VALUE / 2
    private var queuedRepluckHop: Int? = null

    /** True once the calibration hops have passed. */
    var calibrated: Boolean = false
        private set

    /** The current noise floor in dBFS; null before the first hop. */
    val noiseFloorDb: Double? get() = noiseFloor.floorDb

    /** Frames must arrive in hop order, one per hop. Returns the Note event this hop emitted, if any. */
    fun process(frame: Frame): NoteEvent? {
        recent.addLast(frame)
        if (recent.size > recentCapacity) recent.removeFirst()
        if (state == State.Idle) noiseFloor = noiseFloor.add(frame.levelDb)
        if (frame.hop < calibrationHops) return null
        calibrated = true

        val wasOpen = gateOpen
        updateGate(frame)
        if (!gateOpen) {
            state = State.Idle
            queuedRepluckHop = null
            return null
        }

        val onsetHop = findOnset(frame, justOpened = !wasOpen)
        if (onsetHop != null) {
            lastOnsetHop = onsetHop
            state = State.Pending(onsetHop, peakDb = frameAt(onsetHop).levelDb)
        }

        return when (val current = state) {
            is State.Pending -> processPending(current, frame)
            is State.Held -> processHeld(current, frame)
            State.Idle, State.Tail -> null
        }
    }

    private fun updateGate(frame: Frame) {
        val floor = noiseFloor.floorDb ?: frame.levelDb
        if (!gateOpen) {
            if (frame.levelDb >= floor + config.gateOpenMarginDb) {
                gateOpen = true
                hopsBelowClose = 0
            }
            return
        }
        if (frame.levelDb < floor + config.gateCloseMarginDb) hopsBelowClose++ else hopsBelowClose = 0
        if (hopsBelowClose >= gateCloseHoldHops) gateOpen = false
    }

    /** Returns the onset's hop, which for a re-pluck lies [REPLUCK_LOOKAHEAD_HOPS] in the past. */
    private fun findOnset(frame: Frame, justOpened: Boolean): Int? {
        val hop = frame.hop
        if (justOpened && ioiAllows(hop)) return hop

        val queued = queuedRepluckHop
        if (queued != null && hop >= queued + REPLUCK_LOOKAHEAD_HOPS) {
            queuedRepluckHop = null
            val before = frameAt(queued - 1).levelDb
            val after = (queued..queued + REPLUCK_LOOKAHEAD_HOPS).maxOf { frameAt(it).levelDb }
            if (after - before >= config.repluckRiseDb && ioiAllows(queued)) return queued
        }

        if (!isFluxPeak(frame) || !ioiAllows(hop)) return null
        val current = state
        val sounding = current is State.Held || current == State.Tail || (current is State.Pending && current.confirmed)
        if (!sounding) return hop
        if (queuedRepluckHop == null && hop >= 1) queuedRepluckHop = hop
        return null
    }

    private fun ioiAllows(hop: Int): Boolean = hop - lastOnsetHop > minIoiHops

    /** Böck 2012 online peak picking: the max of the last fluxW1 hops and at least the mean of the last fluxW3 + 1 plus δ. */
    private fun isFluxPeak(frame: Frame): Boolean {
        val hop = frame.hop
        if (hop < config.fluxW3 || recent.size < config.fluxW3 + 1) return false
        for (h in hop - config.fluxW1 until hop) if (frameAt(h).flux > frame.flux) return false
        var sum = 0.0
        for (h in hop - config.fluxW3..hop) sum += frameAt(h).flux
        return frame.flux >= sum / (config.fluxW3 + 1) + config.fluxDelta
    }

    private fun processPending(pending: State.Pending, frame: Frame): NoteEvent? {
        pending.peakDb = maxOf(pending.peakDb, frame.levelDb)
        val sinceOnset = frame.hop - pending.onsetHop
        if (sinceOnset < attackSkipHops) return null
        if (isPitched(frame)) pending.pitchedFrames += frame
        if (pending.pitchedFrames.size >= config.confirmFrames) {
            val window = pending.pitchedFrames.takeLast(config.confirmFrames)
            val midis = window.map { fractionalMidi(it) }
            val spreadCents = (midis.max() - midis.min()) * 100.0
            if (spreadCents <= config.confirmSpreadCents) pending.confirmed = true
            if (spreadCents <= (config.steadySpreadCents ?: config.confirmSpreadCents)) {
                return emit(midis.sorted()[midis.size / 2], window, pending.onsetHop, pending.peakDb)
            }
        }
        if (sinceOnset > pendingTimeoutHops) state = State.Tail
        return null
    }

    private fun processHeld(held: State.Held, frame: Frame): NoteEvent? {
        held.peakDb = maxOf(held.peakDb, frame.levelDb)
        if (frame.levelDb < held.peakDb - config.releaseDropDb) {
            state = State.Tail
            return null
        }
        fixOctave(held, frame)?.let { return it }
        if (!config.legatoEnabled || !isPitched(frame)) {
            held.legato = null
            return null
        }
        val midi = fractionalMidi(frame)
        val nearest = midi.roundToInt()
        val jump = abs(nearest - held.pitch.midi)
        if (jump == 0 || jump in config.legatoIgnoredJumpSemitones) {
            held.legato = null
            return null
        }
        val candidate = held.legato
        if (candidate == null || candidate.midi != nearest) {
            held.legato = LegatoCandidate(nearest, frame.hop).also { it.frames += frame }
            return null
        }
        candidate.frames += frame
        if (frame.hop - candidate.startHop < legatoConfirmHops) return null
        return emit(midi, candidate.frames, candidate.startHop, held.peakDb)
    }

    private fun fixOctave(held: State.Held, frame: Frame): NoteEvent? {
        if (frame.hop - held.emittedHop > octaveFixHops || !isPitched(frame)) return null
        val midi = fractionalMidi(frame)
        if (held.pitch.midi - midi.roundToInt() !in config.legatoIgnoredJumpSemitones) return null
        held.lower += frame
        if (held.lower.size < config.octaveFixFrames || held.lower.any { fractionalMidi(it).roundToInt() != midi.roundToInt() }) return null
        return emit(midi, held.lower, held.onsetHop, held.peakDb).copy(replacesLast = true)
    }

    private fun emit(midi: Double, confirming: List<Frame>, onsetHop: Int, peakDb: Double): NoteEvent {
        val pitch = Pitch(midi.roundToInt())
        state = State.Held(pitch, peakDb, onsetHop, emittedHop = recent.last().hop)
        return NoteEvent(
            pitch = pitch,
            cents = (midi - pitch.midi) * 100.0,
            onsetHop = onsetHop,
            confidence = confirming.map { it.pitch.confidence }.average(),
        )
    }

    private fun isPitched(frame: Frame): Boolean =
        frame.pitch.f0Hz != null && frame.pitch.confidence >= config.pitchedMinConfidence

    private fun frameAt(hop: Int): Frame {
        val index = hop - recent.last().hop + recent.size - 1
        require(index in recent.indices) { "hop $hop is outside the kept frames ${recent.first().hop}..${recent.last().hop}" }
        return recent[index]
    }

    private fun fractionalMidi(frame: Frame): Double {
        val f0Hz = requireNotNull(frame.pitch.f0Hz) { "hop ${frame.hop} has no f0" }
        return 69.0 + 12.0 * log2(f0Hz / A4_HZ)
    }

    private companion object {
        /** A re-pluck's level rise is looked for in the flux peak's hop and the next 2. */
        const val REPLUCK_LOOKAHEAD_HOPS = 2
    }
}
