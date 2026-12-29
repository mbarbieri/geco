package geco.ascolto

/**
 * The detector's output for one analysis window.
 * [f0Hz] is null when no period was found or it fell outside the configured frequency range.
 * [confidence] is 1 − d′ at the picked lag, clamped to [0, 1]; downstream stages gate on it
 * (segmenter >= 0.8, Tuner >= 0.70), not on YIN's own threshold.
 */
data class PitchEstimate(val f0Hz: Double?, val confidence: Double)

/**
 * YIN (de Cheveigné & Kawahara 2002) steps 2–5, written from the paper. No octave correction.
 * Integration window W = window / 2; lags from sampleRate / maxFrequency to sampleRate / minFrequency.
 *
 * Step 4 differs from the paper: the pick is the minimum over the whole dip of d′ that lies under
 * the threshold, not the first dip's local minimum. Walking down from the first sub-threshold lag
 * stops at noise ripples on the short-lag side of the dip and reads decaying notes sharp
 * (ADR 0004). With no sub-threshold dip, the global minimum is used.
 *
 * Not thread-safe: holds scratch buffers. One instance per analysis thread.
 */
class YinDetector(private val config: PipelineConfig) {
    private val window = config.yinWindow
    private val integration = window / 2
    private val minLag = (config.sampleRate / config.maxFrequencyHz).toInt().coerceAtLeast(2)
    private val maxLag = (config.sampleRate / config.minFrequencyHz).toInt() + 1

    // Index maxLag + 1 is computed so parabolic interpolation has a right neighbour at maxLag.
    private val difference = DoubleArray(maxLag + 2)
    private val normalized = DoubleArray(maxLag + 2)

    /** [samples] must hold exactly `config.yinWindow` samples, oldest first. */
    fun detect(samples: FloatArray): PitchEstimate {
        require(samples.size == window) { "YIN expects a window of $window samples, got ${samples.size}" }
        computeDifference(samples)
        computeCumulativeMeanNormalized()
        val lag = pickLag() ?: return PitchEstimate(f0Hz = null, confidence = 0.0)
        val confidence = (1.0 - normalized[lag]).coerceIn(0.0, 1.0)
        val f0Hz = config.sampleRate / parabolicLag(lag)
        val inRange = f0Hz >= config.minFrequencyHz && f0Hz <= config.maxFrequencyHz
        return PitchEstimate(f0Hz = if (inRange) f0Hz else null, confidence = confidence)
    }

    /** Step 2: d(τ) = Σ_{j<W} (x[j] − x[j+τ])². */
    private fun computeDifference(x: FloatArray) {
        for (tau in 0..maxLag + 1) {
            var sum = 0.0
            for (j in 0 until integration) {
                val delta = (x[j] - x[j + tau]).toDouble()
                sum += delta * delta
            }
            difference[tau] = sum
        }
    }

    /** Step 3: d′(τ) = d(τ) · τ / Σ_{1..τ} d; d′(0) = 1. All-zero input gives d′ = 1 everywhere. */
    private fun computeCumulativeMeanNormalized() {
        normalized[0] = 1.0
        var running = 0.0
        for (tau in 1..maxLag + 1) {
            running += difference[tau]
            normalized[tau] = if (running == 0.0) 1.0 else difference[tau] * tau / running
        }
    }

    /** Step 4: argmin of the first sub-threshold dip; else the global minimum; null when d′ never drops below 1. */
    private fun pickLag(): Int? {
        var tau = minLag
        while (tau <= maxLag && normalized[tau] >= config.yinThreshold) tau++
        if (tau <= maxLag) {
            var best = tau
            while (tau <= maxLag && normalized[tau] < config.yinThreshold) {
                if (normalized[tau] < normalized[best]) best = tau
                tau++
            }
            return best
        }
        var best = minLag
        for (t in minLag..maxLag) if (normalized[t] < normalized[best]) best = t
        return if (normalized[best] >= 1.0) null else best
    }

    /** Step 5: parabolic interpolation of d′ around [lag]. */
    private fun parabolicLag(lag: Int): Double {
        if (lag <= 1) return lag.toDouble()
        val left = normalized[lag - 1]
        val center = normalized[lag]
        val right = normalized[lag + 1]
        val denominator = left - 2 * center + right
        if (denominator == 0.0) return lag.toDouble()
        return lag + 0.5 * (left - right) / denominator
    }
}
