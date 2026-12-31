package geco.ascolto

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.ln
import kotlin.math.log10
import kotlin.math.max
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * The features of one 10 ms hop, the segmenter's input.
 * [hop] counts hops from the start of the pipeline (the clock of ADR 0001).
 * [levelDb] is 10·log10(mean x²) over the hop's band-filtered samples, in dBFS.
 * [flux] is the log-filtered spectral flux of the window ending at this hop; 0 on the first hop.
 * [pitch] is YIN on the window ending at this hop.
 */
data class Frame(val hop: Int, val levelDb: Double, val flux: Double, val pitch: PitchEstimate)

/**
 * Turns audio into one [Frame] per hop. The audio first passes the input band filter, whose state carries over
 * from hop to hop. The flux window and the YIN window both end at the end of the hop;
 * before enough audio has arrived they are padded with leading zeros.
 * Not thread-safe: holds filter state and scratch buffers. One instance per pipeline.
 */
class FeatureExtractor(private val config: PipelineConfig) {
    private val hopSamples = config.hopSamples
    private val historySize = max(config.yinWindow, config.fluxWindow)
    private val history = FloatArray(historySize)
    private val yinScratch = FloatArray(config.yinWindow)
    private val highPass = highPassFilter(config.sampleRate, config.inputHighPassHz)
    private val lowPass = listOf(lowPassFilter(config.sampleRate, config.inputLowPassHz)) +
        steepLowPassFilter(config.sampleRate, config.clickLowPassHz, config.clickLowPassOrder)
    private val detector = YinDetector(config)
    private val flux = SpectralFlux(config)
    private var nextHop = 0

    /** [hop] must hold exactly `config.hopSamples` samples, the next ones in capture order. */
    fun process(hop: FloatArray): Frame {
        require(hop.size == hopSamples) { "a hop must hold $hopSamples samples, got ${hop.size}" }
        history.copyInto(history, 0, hopSamples, historySize)

        var energy = 0.0
        for (i in 0 until hopSamples) {
            val filtered = lowPass.fold(highPass.next(hop[i].toDouble())) { x, section -> section.next(x) }
            history[historySize - hopSamples + i] = filtered.toFloat()
            energy += filtered * filtered
        }
        val levelDb = 10.0 * log10(energy / hopSamples + SILENCE_ENERGY)

        val fluxValue = flux.next(history, historySize - config.fluxWindow)

        history.copyInto(yinScratch, 0, historySize - config.yinWindow, historySize)
        val pitch = detector.detect(yinScratch)

        return Frame(hop = nextHop++, levelDb = levelDb, flux = fluxValue, pitch = pitch)
    }

    private companion object {
        /** Keeps log10 finite on digital silence: −120 dBFS. */
        const val SILENCE_ENERGY = 1e-12
    }
}

/**
 * Böck, Krebs & Schedl 2012, "SF log filtered": Hann window → |FFT| → triangular filterbank with one band
 * per semitone between fluxMinHz and fluxMaxHz → log(1 + λ·X) → sum of half-wave-rectified band differences.
 */
private class SpectralFlux(config: PipelineConfig) {
    private val size = config.fluxWindow
    private val lambda = config.fluxLambda
    private val hann = DoubleArray(size) { 0.5 - 0.5 * cos(2 * PI * it / size) }
    private val real = DoubleArray(size)
    private val imaginary = DoubleArray(size)
    private val magnitude = DoubleArray(size / 2 + 1)
    private val bands: List<DoubleArray> = semitoneFilterbank(config.sampleRate, size, config.fluxMinHz, config.fluxMaxHz)
    private var previous = DoubleArray(bands.size)
    private var current = DoubleArray(bands.size)
    private var hasPrevious = false

    init {
        require(size > 0 && size and (size - 1) == 0) { "fluxWindow must be a power of two, was $size" }
    }

    fun next(samples: FloatArray, offset: Int): Double {
        for (i in 0 until size) {
            real[i] = samples[offset + i] * hann[i]
            imaginary[i] = 0.0
        }
        fft(real, imaginary)
        for (k in magnitude.indices) magnitude[k] = sqrt(real[k] * real[k] + imaginary[k] * imaginary[k])
        for ((band, weights) in bands.withIndex()) {
            var sum = 0.0
            for (k in weights.indices) if (weights[k] != 0.0) sum += weights[k] * magnitude[k]
            current[band] = ln(1.0 + lambda * sum)
        }
        var flux = 0.0
        if (hasPrevious) for (band in current.indices) flux += max(0.0, current[band] - previous[band])
        val swap = previous
        previous = current
        current = swap
        hasPrevious = true
        return flux
    }
}

/**
 * Triangular bands centred on each semitone from [minHz] up to [maxHz]; band b spans centres b − 1 to b + 1.
 * Low bands narrower than one FFT bin fall back to the bin nearest their centre.
 */
private fun semitoneFilterbank(sampleRate: Int, fftSize: Int, minHz: Double, maxHz: Double): List<DoubleArray> {
    val binHz = sampleRate.toDouble() / fftSize
    val binCount = fftSize / 2 + 1
    val centers = generateSequence(minHz) { it * 2.0.pow(1.0 / 12) }.takeWhile { it <= maxHz }.toList()
    return (1 until centers.size - 1).map { band ->
        val low = centers[band - 1]
        val mid = centers[band]
        val high = centers[band + 1]
        val weights = DoubleArray(binCount) { bin ->
            val hz = bin * binHz
            when {
                hz in low..mid -> (hz - low) / (mid - low)
                hz in mid..high -> (high - hz) / (high - mid)
                else -> 0.0
            }
        }
        if (weights.sum() == 0.0) weights[(mid / binHz).roundToInt().coerceIn(0, binCount - 1)] = 1.0
        weights
    }
}

/** In-place iterative radix-2 FFT. The size must be a power of two. */
internal fun fft(real: DoubleArray, imaginary: DoubleArray) {
    val n = real.size
    var j = 0
    for (i in 1 until n) {
        var bit = n shr 1
        while (j and bit != 0) {
            j = j xor bit
            bit = bit shr 1
        }
        j = j xor bit
        if (i < j) {
            var swap = real[i]; real[i] = real[j]; real[j] = swap
            swap = imaginary[i]; imaginary[i] = imaginary[j]; imaginary[j] = swap
        }
    }
    var length = 2
    while (length <= n) {
        val angle = -2 * PI / length
        val stepReal = cos(angle)
        val stepImaginary = sin(angle)
        var start = 0
        while (start < n) {
            var twiddleReal = 1.0
            var twiddleImaginary = 0.0
            for (k in 0 until length / 2) {
                val a = start + k
                val b = a + length / 2
                val productReal = real[b] * twiddleReal - imaginary[b] * twiddleImaginary
                val productImaginary = real[b] * twiddleImaginary + imaginary[b] * twiddleReal
                real[b] = real[a] - productReal
                imaginary[b] = imaginary[a] - productImaginary
                real[a] += productReal
                imaginary[a] += productImaginary
                val nextReal = twiddleReal * stepReal - twiddleImaginary * stepImaginary
                twiddleImaginary = twiddleReal * stepImaginary + twiddleImaginary * stepReal
                twiddleReal = nextReal
            }
            start += length
        }
        length = length shl 1
    }
}
