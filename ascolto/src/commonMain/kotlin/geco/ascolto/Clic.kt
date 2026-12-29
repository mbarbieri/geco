package geco.ascolto

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * Il clic del metronomo: un sibilo brevissimo che sale da [LOW_HZ] a [HIGH_HZ], sopra le note della chitarra.
 * Così il filtro dell'ascolto lo toglie, e [ClickFinder] lo ritrova con precisione anche mentre si suona.
 */
object Click {
    const val LOW_HZ = 6000.0
    const val HIGH_HZ = 10000.0
    const val SECONDS = 0.02

    fun samples(sampleRate: Int): FloatArray = chirp(sampleRate) { cos(it) }

    internal fun chirp(sampleRate: Int, wave: (Double) -> Double): FloatArray {
        val size = (sampleRate * SECONDS).toInt()
        return FloatArray(size) { i ->
            val t = i.toDouble() / sampleRate
            val phase = 2 * PI * (LOW_HZ * t + (HIGH_HZ - LOW_HZ) * t * t / (2 * SECONDS))
            val fade = 0.5 - 0.5 * cos(2 * PI * i / (size - 1))
            (fade * wave(phase)).toFloat()
        }
    }
}

/** [offset] è il campione in cui il clic comincia, [likeness] quanto gli somiglia, da 0 a 1. */
data class FoundClick(val offset: Int, val likeness: Double)

/**
 * Cerca il clic in una registrazione confrontandola con il clic stesso (filtro adattato).
 * La forza da sola non basta: anche il plettro ha suoni acuti. Perciò si divide per l'energia di quel punto e resta la forma.
 */
class ClickFinder(private val sampleRate: Int) {
    private val cosine = Click.chirp(sampleRate) { cos(it) }
    private val sine = Click.chirp(sampleRate) { sin(it) }
    private val energy = cosine.sumOf { it.toDouble() * it }

    /** Null se il clic non si distingue dal resto. */
    fun find(audio: FloatArray): FoundClick? {
        val last = audio.size - cosine.size
        if (last <= 0) return null
        val filters = List(2) { highPassFilter(sampleRate, HIGH_PASS_HZ) }
        val high = FloatArray(audio.size) { i -> filters.fold(audio[i].toDouble()) { x, filter -> filter.next(x) }.toFloat() }
        val sums = DoubleArray(audio.size + 1)
        for (i in high.indices) sums[i + 1] = sums[i] + high[i] * high[i]

        fun strength(start: Int): Double {
            var a = 0.0
            var b = 0.0
            for (i in cosine.indices) {
                val x = high[start + i]
                a += x * cosine[i]
                b += x * sine[i]
            }
            return sqrt(a * a + b * b)
        }
        fun likeness(start: Int, strength: Double) = strength / sqrt(energy * (sums[start + cosine.size] - sums[start]) + 1e-12)
        fun score(start: Int) = strength(start).let { it * likeness(start, it) }

        val best = (0..last step STEP).maxBy(::score)
        val offset = (max(0, best - STEP)..minOf(last, best + STEP)).maxBy(::score)
        return FoundClick(offset, likeness(offset, strength(offset))).takeIf { it.likeness >= MIN_LIKENESS }
    }

    private companion object {
        const val STEP = 3
        const val HIGH_PASS_HZ = 4000.0
        const val MIN_LIKENESS = 0.45
    }
}
