package geco.ascolto

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * One second-order filter section (direct form I), coefficients already divided by a0.
 * Not thread-safe: holds the last two inputs and outputs.
 */
class Biquad(private val b0: Double, private val b1: Double, private val b2: Double, private val a1: Double, private val a2: Double) {
    private var x1 = 0.0
    private var x2 = 0.0
    private var y1 = 0.0
    private var y2 = 0.0

    fun next(x: Double): Double {
        val y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
        x2 = x1
        x1 = x
        y2 = y1
        y1 = y
        return y
    }
}

/** Butterworth high-pass, 12 dB per octave, 3 dB down at [cutoffHz]. */
fun highPassFilter(sampleRate: Int, cutoffHz: Double): Biquad {
    val cosine = cos(2 * PI * cutoffHz / sampleRate)
    return butterworth(sampleRate, cutoffHz, b0 = (1 + cosine) / 2, b1 = -(1 + cosine))
}

/** Butterworth low-pass, 12 dB per octave, 3 dB down at [cutoffHz]. */
fun lowPassFilter(sampleRate: Int, cutoffHz: Double): Biquad {
    val cosine = cos(2 * PI * cutoffHz / sampleRate)
    return butterworth(sampleRate, cutoffHz, b0 = (1 - cosine) / 2, b1 = 1 - cosine)
}

/** Butterworth low-pass of [order] 2, 4, 6…: flat below [cutoffHz], then 6 dB per octave for each unit of order. */
fun steepLowPassFilter(sampleRate: Int, cutoffHz: Double, order: Int): List<Biquad> {
    val cosine = cos(2 * PI * cutoffHz / sampleRate)
    return List(order / 2) { k ->
        butterworth(sampleRate, cutoffHz, b0 = (1 - cosine) / 2, b1 = 1 - cosine, q = 1 / (2 * cos(PI * (2 * k + 1) / (2 * order))))
    }
}

/** The shared denominator; [q] = 1/√2 is a filter of order 2. Both numerators are symmetric, so b2 = b0. */
private fun butterworth(sampleRate: Int, cutoffHz: Double, b0: Double, b1: Double, q: Double = 1 / sqrt(2.0)): Biquad {
    val omega = 2 * PI * cutoffHz / sampleRate
    val alpha = sin(omega) / (2 * q)
    val a0 = 1 + alpha
    return Biquad(b0 / a0, b1 / a0, b0 / a0, -2 * cos(omega) / a0, (1 - alpha) / a0)
}
