package geco.ascolto

import kotlin.math.roundToInt

/**
 * Every constant of the audio pipeline: input band, YIN detector, features and segmenter, Tuner.
 * Defaults are the values tuned in the pitch-detection spike (ADR 0004) and the
 * Tuner accuracy study (ADR 0005). Not user-editable: the app uses the defaults; `:tools` overrides
 * fields to replay takes and search parameters.
 * Durations are in milliseconds; [hops] converts them to hop counts, the pipeline's clock (ADR 0001).
 */
data class PipelineConfig(
    // Capture.
    val sampleRate: Int = 48_000,
    val hopMs: Double = 10.0,

    // Input band: level, flux and pitch are all read from the mic signal after a high-pass and a low-pass at these
    // frequencies, so rumble and hiss outside the guitar's range do not raise the noise floor (ADR 0004).
    val inputHighPassHz: Double = 60.0,
    val inputLowPassHz: Double = 3000.0,
    // A second, steep low-pass keeps the app's own click (6-10 kHz) out. Fretta has none: order 0 leaves it out.
    val clickLowPassHz: Double = 3500.0,
    val clickLowPassOrder: Int = 0,

    // YIN detector.
    val yinWindow: Int = 2048,
    val yinThreshold: Double = 0.15,
    val minFrequencyHz: Double = 70.0,
    val maxFrequencyHz: Double = 1400.0,

    // Features: log-filtered spectral flux on semitone bands.
    val fluxWindow: Int = 1024,
    val fluxMinHz: Double = 70.0,
    val fluxMaxHz: Double = 8000.0,
    val fluxLambda: Double = 1.0,

    // Segmenter: onset.
    val fluxW1: Int = 3,
    val fluxW3: Int = 8,
    val fluxDelta: Double = 0.1,
    val repluckRiseDb: Double = 4.5,
    val minIoiMs: Double = 50.0,

    // Segmenter: confirmation. A frame is pitched when confidence >= this and f0 is in range.
    val pitchedMinConfidence: Double = 0.8,
    val attackSkipMs: Double = 30.0,
    val confirmFrames: Int = 5,
    val confirmSpreadCents: Double = 40.0,
    val pendingTimeoutMs: Double = 350.0,

    // Segmenter: level gate and release. Noise floor = percentile of idle levels over a window.
    val gateOpenMarginDb: Double = 12.0,
    val gateCloseMarginDb: Double = 6.0,
    val gateCloseHoldMs: Double = 60.0,
    val noiseFloorPercentile: Double = 10.0,
    val noiseFloorWindowMs: Double = 3000.0,
    val calibrationMs: Double = 500.0,
    val releaseDropDb: Double = 15.0,

    // Segmenter: legato.
    val legatoEnabled: Boolean = true,
    val legatoConfirmMs: Double = 80.0,
    val legatoIgnoredJumpSemitones: Set<Int> = setOf(12, 19, 24),

    // Segmenter: steadiness. Once a note could be confirmed, it is emitted only when `confirmFrames` pitched frames lie within
    // this many cents: the noise of the fingers has a pitch too, but it wavers. Fretta emits at once: null leaves it out.
    val steadySpreadCents: Double? = null,

    // Segmenter: octave correction. YIN can read the attack of a wound string 12, 19 or 24 semitones high and then settle.
    // A drop by one of those jumps, this soon after the note, replaces the note. Fretta has none: 0 leaves it out.
    val octaveFixMs: Double = 0.0,
    val octaveFixFrames: Int = 3,

    // Tuner. Its noise floor follows the gate's rule (percentile, window, calibration above).
    val tunerMinConfidence: Double = 0.70,
    val tunerLevelMarginDb: Double = 12.0,
    val tunerMedianFrames: Int = 9,
    val tunerInTuneCents: Double = 3.0,
    val tunerOutOfTuneCents: Double = 5.0,
    val tunerHoldMs: Double = 1500.0,
) {
    init {
        require(sampleRate > 0) { "sampleRate must be positive, was $sampleRate" }
        require(hopMs > 0.0) { "hopMs must be positive, was $hopMs" }
        require(minFrequencyHz > 0.0 && minFrequencyHz < maxFrequencyHz) {
            "frequency range must satisfy 0 < min < max, was $minFrequencyHz..$maxFrequencyHz Hz"
        }
        require(inputHighPassHz > 0.0 && inputHighPassHz < inputLowPassHz && inputLowPassHz < sampleRate / 2.0) {
            "input band must satisfy 0 < high-pass < low-pass < ${sampleRate / 2.0} Hz, was $inputHighPassHz..$inputLowPassHz Hz"
        }
        require(yinThreshold > 0.0 && yinThreshold < 1.0) { "yinThreshold must be in (0, 1), was $yinThreshold" }
        val longestLag = (sampleRate / minFrequencyHz).toInt() + 2
        require(yinWindow / 2 + longestLag <= yinWindow) {
            "yinWindow $yinWindow is too short for ${minFrequencyHz} Hz at $sampleRate Hz: needs window/2 + $longestLag samples"
        }
        require(tunerInTuneCents < tunerOutOfTuneCents) {
            "tunerInTuneCents ($tunerInTuneCents) must be below tunerOutOfTuneCents ($tunerOutOfTuneCents)"
        }
    }

    /** Samples per hop: 480 at the defaults. */
    val hopSamples: Int get() = (sampleRate * hopMs / 1000.0).roundToInt()

    /** Number of hops in [ms], rounded to the nearest hop. */
    fun hops(ms: Double): Int = (ms / hopMs).roundToInt()
}

/**
 * I valori dell'ascolto per il browser, regolati sulle registrazioni di Fretta e su quelle fatte in Chrome su un telefono.
 * La variazione ammessa è più stretta che in Fretta: Chrome sente anche i rumori delle dita, che oscillano più di una nota.
 */
val WEB_CONFIG = PipelineConfig(clickLowPassOrder = 10, steadySpreadCents = 15.0, octaveFixMs = 200.0)
