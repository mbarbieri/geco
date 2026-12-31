package geco.ascolto

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.log2
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sqrt

/**
 * Com'è andata una triade. [heard] sono le tre note che spiegano meglio il suono, in numeri MIDI.
 * [ratio] confronta quella attesa con la migliore (1 se è lei), [balance] la nota più debole con la più forte.
 */
data class TriadResult(val heard: List<Int>, val expected: List<Int>, val ratio: Double, val balance: Double, val explained: Double) {
    val sameNotes get() = heard.map { it % 12 }.toSet() == expected.map { it % 12 }.toSet()
    val missing get() = balance < MIN_BALANCE
    val correct get() = ratio >= MIN_RATIO && !missing

    companion object {
        const val MIN_RATIO = 0.97
        const val MIN_BALANCE = 0.12
    }

    /** Nessuna triade spiega il suono: erano le dita sulle corde, non un accordo. */
    val noise get() = !correct && explained < 0.55
}

/**
 * Dice se tre note suonate insieme sono quelle attese. Una nota sola si legge dal periodo; con tre insieme serve lo spettro:
 * si prova ogni triade possibile, e quelle attese con una nota spostata, e si guarda quale spiega meglio ciò che si sente.
 */
class TriadJudge(private val sampleRate: Int) {
    private val hann = DoubleArray(WINDOW) { 0.5 - 0.5 * cos(2 * PI * it / (WINDOW - 1)) }

    /** Per ogni punto dello spettro, il gradino di un terzo di semitono in cui cade, o -1. */
    private val step = IntArray(WINDOW + 1) { k ->
        val hz = k * sampleRate / (2.0 * WINDOW)
        (((69 + 12 * log2(maxOf(hz, 1.0) / 440)) * PER_SEMITONE).roundToInt() - LOWEST).takeIf { it in 0 until STEPS } ?: -1
    }
    private val filled = step.toSet()

    /** Gli acuti contano meno: lì tutte le triadi hanno armonici ovunque. */
    private val weight = DoubleArray(STEPS) { 1 / (1 + exp((it.toDouble() / PER_SEMITONE + 50 - 92) / 3)) }
    private val models = List(NOTES.count()) { i ->
        val from = (NOTES.first + i) * PER_SEMITONE - LOWEST - PER_SEMITONE
        DoubleArray(STEPS) { s -> (NOTE_MODEL.getOrNull(s - from) ?: 0.0) * weight[s] }
    }
    private val overlap = List(models.size) { a -> DoubleArray(models.size) { b -> dot(models[a], models[b]) } }

    /** [audio] comincia dall'attacco dell'accordo e dura almeno [LENGTH] campioni. */
    fun judge(audio: FloatArray, expected: List<Int>): TriadResult {
        val sound = spectrum(audio)
        val total = dot(sound, sound) + 1e-12
        val match = DoubleArray(models.size) { dot(models[it], sound) }
        val moved = (0..2).flatMap { i -> listOf(-2, -1, 1, 2).map { d -> expected.mapIndexed { j, n -> if (i == j) n + d else n }.sorted() } }
        val all = (TRIADS + moved + listOf(expected)).filter { t -> t.toSet().size == 3 && t.all { it in NOTES } }.toSet()
        val fits = all.associateWith { fit(it, match) }
        val best = fits.maxByOrNull { it.value.first }!!
        val wanted = fits.getValue(expected)
        val strengths = wanted.second
        return TriadResult(
            best.key, expected,
            ratio = if (best.value.first > 0) wanted.first / best.value.first else 0.0,
            balance = strengths.max().let { if (it > 0) strengths.min() / it else 0.0 },
            explained = best.value.first / total,
        )
    }

    private fun spectrum(audio: FloatArray): DoubleArray {
        val real = DoubleArray(2 * WINDOW) { if (it < WINDOW && SKIP + it < audio.size) audio[SKIP + it] * hann[it] else 0.0 }
        val imaginary = DoubleArray(2 * WINDOW)
        fft(real, imaginary)
        val result = DoubleArray(STEPS)
        for (k in step.indices) if (step[k] >= 0) result[step[k]] = maxOf(result[step[k]], sqrt(real[k] * real[k] + imaginary[k] * imaginary[k]))
        // In basso i gradini sono più fitti dello spettro: quelli vuoti stanno tra i due vicini.
        for (s in result.indices) if (s !in filled) {
            val before = (s downTo 0).firstOrNull { it in filled }
            val after = (s until STEPS).firstOrNull { it in filled }
            result[s] = when {
                before == null -> result[after!!]
                after == null -> result[before]
                else -> result[before] + (result[after] - result[before]) * (s - before) / (after - before)
            }
        }
        return DoubleArray(STEPS) { result[it].pow(COMPRESSION) * weight[it] }
    }

    /** Quanto suono spiegano queste tre note, e con quale forza ciascuna. Le forze non possono essere negative. */
    private fun fit(notes: List<Int>, match: DoubleArray): Pair<Double, DoubleArray> {
        val index = notes.map { it - NOTES.first }
        var best = 0.0
        var strengths = DoubleArray(3)
        for (subset in SUBSETS) {
            val a = solve(subset.map { i -> DoubleArray(subset.size + 1) { j -> if (j < subset.size) overlap[index[i]][index[subset[j]]] else match[index[i]] } }) ?: continue
            if (a.any { it < 0 }) continue
            val energy = subset.indices.sumOf { a[it] * match[index[subset[it]]] }
            if (energy > best) {
                best = energy
                strengths = DoubleArray(3).also { s -> subset.forEachIndexed { k, i -> s[i] = a[k] } }
            }
        }
        return best to strengths
    }

    private fun solve(rows: List<DoubleArray>): DoubleArray? {
        val n = rows.size
        for (i in 0 until n) {
            if (rows[i][i] < 1e-9) return null
            for (r in 0 until n) if (r != i) {
                val factor = rows[r][i] / rows[i][i]
                for (c in i..n) rows[r][c] -= factor * rows[i][c]
            }
        }
        return DoubleArray(n) { rows[it][n] / rows[it][it] }
    }

    private fun dot(a: DoubleArray, b: DoubleArray): Double {
        var sum = 0.0
        for (i in a.indices) sum += a[i] * b[i]
        return sum
    }

    companion object {
        private const val WINDOW = 16384

        /** Si salta il colpo del plettro e il tempo di toccare le tre corde. */
        private const val SKIP = 4800
        const val LENGTH = SKIP + WINDOW

        private const val PER_SEMITONE = 3
        private const val LOWEST = 50 * PER_SEMITONE
        private const val STEPS = 60 * PER_SEMITONE
        private const val COMPRESSION = 0.7
        private val NOTES = 48..83
        private val SUBSETS = listOf(listOf(0, 1, 2), listOf(0, 1), listOf(0, 2), listOf(1, 2), listOf(0), listOf(1), listOf(2))

        /** Maggiori, minori, diminuite e aumentate, in ogni rivolto stretto. */
        private val TRIADS = listOf(
            listOf(0, 4, 7), listOf(0, 3, 8), listOf(0, 5, 9), listOf(0, 3, 7), listOf(0, 4, 9), listOf(0, 5, 8),
            listOf(0, 3, 6), listOf(0, 3, 9), listOf(0, 6, 9), listOf(0, 4, 8),
        ).flatMap { shape -> (50..79 - shape.last()).map { low -> shape.map { low + it } } }

        /** Lo spettro medio di una nota di chitarra, a terzi di semitono, da un semitono sotto la nota. Viene dalle registrazioni. */
        private val NOTE_MODEL = doubleArrayOf(
            0.028, 0.051, 0.258, 0.435, 0.127, 0.030, 0.025, 0.022, 0.021, 0.023, 0.023, 0.022, 0.022, 0.022, 0.020,
            0.020, 0.019, 0.019, 0.019, 0.018, 0.020, 0.019, 0.019, 0.019, 0.019, 0.018, 0.019, 0.018, 0.020, 0.019,
            0.019, 0.019, 0.020, 0.021, 0.020, 0.024, 0.029, 0.037, 0.207, 0.474, 0.075, 0.030, 0.025, 0.021, 0.021,
            0.020, 0.019, 0.017, 0.018, 0.017, 0.017, 0.016, 0.016, 0.017, 0.018, 0.018, 0.018, 0.021, 0.024, 0.104,
            0.395, 0.054, 0.022, 0.018, 0.018, 0.018, 0.017, 0.016, 0.016, 0.014, 0.014, 0.015, 0.016, 0.021, 0.078,
            0.302, 0.041, 0.016, 0.015, 0.013, 0.013, 0.013, 0.013, 0.013, 0.015, 0.017, 0.209, 0.210, 0.016, 0.015,
            0.014, 0.013, 0.012, 0.012, 0.014, 0.026, 0.158, 0.028, 0.013, 0.013, 0.013, 0.014, 0.014, 0.020, 0.186,
            0.027, 0.012, 0.012, 0.012, 0.012, 0.029,
        )
    }
}

/**
 * Sente quando parte un accordo, dal solo volume: con tre note insieme l'altezza non si legge, quindi [Segmenter] non basta.
 * Se durante la raccolta arriva un altro attacco si riparte da quello: il primo era il rumore delle dita che si spostano.
 * Restituisce l'audio dall'attacco, quando ce n'è abbastanza per giudicarlo.
 */
class StrumFinder(private val hop: Int) {
    private val levels = ArrayDeque<Double>()
    private var sound: FloatArray? = null
    private var filled = 0

    /** Dimentica quello che stava raccogliendo: si aspetta un altro accordo. */
    fun restart() { sound = null; levels.clear() }

    /** [floor] è il rumore della stanza, in decibel come [level]. */
    fun add(block: FloatArray, level: Double, floor: Double): FloatArray? {
        levels.addLast(level)
        if (levels.size > BEFORE) levels.removeFirst()
        if ((sound == null || filled >= ATTACK * hop) && levels.size == BEFORE && level >= floor + ABOVE_FLOOR_DB && level >= levels.min() + RISE_DB) {
            sound = FloatArray((TriadJudge.LENGTH + hop - 1) / hop * hop)
            filled = 0
        }
        val current = sound ?: return null
        block.copyInto(current, filled)
        filled += hop
        if (filled < current.size) return null
        sound = null
        levels.clear()
        return current
    }

    private companion object {
        const val BEFORE = 8
        const val ABOVE_FLOOR_DB = 15.0
        const val RISE_DB = 8.0
        const val ATTACK = 14
    }
}
