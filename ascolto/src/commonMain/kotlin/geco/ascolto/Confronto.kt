package geco.ascolto

import kotlin.math.abs

enum class Outcome { CORRECT, OCTAVE, WRONG, MISSED, EXTRA }

/** [expected] e [heard] sono indici nelle due liste; null se manca il corrispondente. */
data class Match(val expected: Int?, val heard: Int?, val outcome: Outcome)

private fun costs(expected: List<Int>, heard: List<Int>): Array<IntArray> {
    val cost = Array(expected.size + 1) { i -> IntArray(heard.size + 1) { j -> if (i == 0) j else if (j == 0) i else 0 } }
    for (i in 1..expected.size) for (j in 1..heard.size) {
        val swap = cost[i - 1][j - 1] + if (expected[i - 1] == heard[j - 1]) 0 else 1
        cost[i][j] = minOf(swap, cost[i - 1][j] + 1, cost[i][j - 1] + 1)
    }
    return cost
}

/** A che punto si è mentre si suona: quante note attese sono già passate. Tra punti ugualmente probabili vale il primo. */
fun progress(expected: List<Int>, heard: List<Int>): Int {
    val cost = costs(expected, heard)
    return (0..expected.size).minBy { cost[it][heard.size] }
}

/** Mette in fila le note sentite con quelle attese, in semitoni MIDI, con meno differenze possibile (come `scoreTake` di Fretta). */
fun align(expected: List<Int>, heard: List<Int>): List<Match> {
    val cost = costs(expected, heard)
    fun swap(i: Int, j: Int) = cost[i - 1][j - 1] + if (expected[i - 1] == heard[j - 1]) 0 else 1
    val matches = ArrayList<Match>()
    var i = expected.size
    var j = heard.size
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && cost[i][j] == swap(i, j)) {
            i--; j--
            val gap = abs(expected[i] - heard[j])
            matches += Match(i, j, if (gap == 0) Outcome.CORRECT else if (gap % 12 == 0) Outcome.OCTAVE else Outcome.WRONG)
        } else if (i > 0 && cost[i][j] == cost[i - 1][j] + 1) {
            matches += Match(--i, null, Outcome.MISSED)
        } else {
            matches += Match(null, --j, Outcome.EXTRA)
        }
    }
    return matches.asReversed()
}

/** [beat] per ogni nota sentita, o null se è di troppo. Ogni battito prende al massimo una nota: la più vicina. */
fun assignToBeats(beats: List<Double>, onsets: List<Double>, reach: Double): List<Int?> {
    val result = MutableList<Int?>(onsets.size) { null }
    for (b in beats.indices) {
        val nearest = onsets.indices.filter { result[it] == null && abs(onsets[it] - beats[b]) <= reach }.minByOrNull { abs(onsets[it] - beats[b]) }
        if (nearest != null) result[nearest] = b
    }
    return result
}
