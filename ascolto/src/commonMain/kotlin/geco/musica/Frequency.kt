package geco.musica

import kotlin.math.log2
import kotlin.math.pow
import kotlin.math.roundToInt

/** Il La di riferimento. */
const val A4_HZ = 440.0

/** The Pitch nearest to a measured frequency and how far off it is, in cents (-50..+50). */
data class PitchReading(val pitch: Pitch, val cents: Double)

fun frequencyToPitch(hz: Double, a4Hz: Double = A4_HZ): PitchReading {
    require(hz.isFinite() && hz > 0.0) { "frequency must be a positive finite number, was $hz" }
    val exactMidi = 69.0 + 12.0 * log2(hz / a4Hz)
    val nearestMidi = exactMidi.roundToInt()
    return PitchReading(pitch = Pitch(nearestMidi), cents = (exactMidi - nearestMidi) * 100.0)
}

fun pitchToFrequency(pitch: Pitch, a4Hz: Double = A4_HZ): Double =
    a4Hz * 2.0.pow((pitch.midi - 69) / 12.0)
