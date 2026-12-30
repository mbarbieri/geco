package geco

import geco.ascolto.*
import java.io.File
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Properties
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.sin
import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

private const val RATE = 48_000

/** Le registrazioni di Fretta, risuonate attraverso l'ascolto del browser. */
class AscoltoTest {
    private class Take(val name: String, val audio: FloatArray, val expected: List<Int>)

    private val config = WEB_CONFIG

    private fun listen(audio: FloatArray): List<NoteEvent> {
        val features = FeatureExtractor(config)
        val segmenter = Segmenter(config)
        val events = ArrayList<NoteEvent>()
        for (start in 0..audio.size - 480 step 480) segmenter.process(features.process(audio.copyOfRange(start, start + 480)))?.let { if (it.replacesLast) events.removeLast(); events += it }
        return events
    }

    private fun peak(audio: FloatArray) = audio.maxOf { abs(it) }

    private fun withClicks(audio: FloatArray, amplitude: Float): FloatArray {
        val click = Click.samples(RATE)
        val out = audio.copyOf()
        for (start in 0 until audio.size step 36_000) for (i in click.indices) if (start + i < out.size) out[start + i] += amplitude * click[i]
        return out
    }

    private fun score(change: (FloatArray) -> FloatArray): Map<Outcome, Int> =
        takes.parallelStream().map { take -> align(take.expected, listen(change(take.audio)).map { it.pitch.midi }) }.toList().flatten().groupingBy { it.outcome }.eachCount()

    @Test
    fun `le registrazioni danno almeno il 94 per cento di note giuste`() {
        val plain = score { it }
        println("senza clic: $plain")
        assertEquals(192, takes.sumOf { it.expected.size })
        assertTrue(plain.getValue(Outcome.CORRECT) >= 181, "$plain")
        assertTrue((plain[Outcome.EXTRA] ?: 0) <= 14, "$plain")
    }

    @Test
    fun `un clic forte come la chitarra non aggiunge note`() {
        val extra = score { it }[Outcome.EXTRA] ?: 0
        for (gain in listOf(0.3f, 1f)) {
            val clicked = score { withClicks(it, gain * peak(it)) }
            println("clic a $gain: $clicked")
            assertTrue(clicked.getValue(Outcome.CORRECT) >= 181, "$clicked")
            assertTrue((clicked[Outcome.EXTRA] ?: 0) <= extra + 6, "$extra senza clic, con: $clicked")
        }
    }

    @Test
    fun `il clic si ritrova entro 1 ms anche sopra la chitarra`() {
        val finder = ClickFinder(RATE)
        val click = Click.samples(RATE)
        val random = Random(1)
        var found = 0
        val tries = 100
        repeat(tries) {
            val take = takes.random(random)
            val start = random.nextInt(take.audio.size - 28_800)
            val audio = take.audio.copyOfRange(start, start + 28_800)
            val at = random.nextInt(24_000)
            for (i in click.indices) audio[at + i] += 0.1f * peak(take.audio) * click[i]
            if (finder.find(audio)?.let { abs(it.offset - at) <= 48 } == true) found++
        }
        println("clic ritrovati: $found su $tries")
        assertTrue(found >= 95, "$found su $tries")
    }

    @Test
    fun `senza clic non se ne trova uno`() {
        val finder = ClickFinder(RATE)
        val wrong = takes.sumOf { take -> (0 until take.audio.size - 28_800 step 28_800).count { finder.find(take.audio.copyOfRange(it, it + 28_800)) != null } }
        val total = takes.sumOf { (it.audio.size - 1) / 28_800 }
        println("clic inventati: $wrong su $total")
        assertTrue(wrong <= total / 20, "$wrong su $total")
        assertNull(finder.find(FloatArray(28_800)))
    }

    @Test
    fun `un bending di un tono si legge entro 2 centesimi sulla nota tenuta`() {
        val random = Random(2)
        var phase = 0.0
        // Mezzo secondo di stanza, Re4 per 0,8 s, salita di 0,4 s, poi fermo 30 centesimi sotto il Mi.
        val audio = FloatArray(RATE * 4) { i ->
            val t = i.toDouble() / RATE - 0.6
            val midi = 62 + 1.7 * ((t - 0.8) / 0.4).coerceIn(0.0, 1.0)
            phase += 2 * PI * 440 * Math.pow(2.0, (midi - 69) / 12) / RATE
            val noise = (random.nextDouble() - 0.5) * 1e-4
            (if (t < 0) noise else 0.1 * sin(phase) + 0.05 * sin(2 * phase) + 0.02 * sin(3 * phase) + noise).toFloat()
        }
        val features = FeatureExtractor(config)
        val held = HeldNote(config)
        val readings = (0..audio.size - 480 step 480).mapNotNull { held.add(features.process(audio.copyOfRange(it, it + 480)), it > 0.6 * RATE) }
        assertEquals(62.0, assertNotNull(readings.first()), 0.02)
        assertEquals(63.7, readings.last(), 0.02)
    }

    @Test
    fun `ogni battito prende una nota sola, la più vicina`() {
        assertEquals(listOf(0, null, 1, null), assignToBeats(listOf(0.0, 750.0, 1500.0), listOf(20.0, 200.0, 740.0, 1900.0), 300.0))
    }

    @Test
    fun `mentre si suona si sa a che punto si è`() {
        // Il La è sia al quinto tasto della corda 6 sia sulla corda 5 a vuoto.
        val notes = (40..52).toList() + (45..57)
        assertEquals(0, progress(notes, emptyList()))
        assertEquals(6, progress(notes, (40..45).toList()))
        assertEquals(6, progress(notes, listOf(40, 41, 43, 44, 45)))
        assertEquals(6, progress(notes, listOf(40, 41, 99, 42, 43, 44, 45)))
        assertEquals(notes.size, progress(notes, notes))
    }

    /** Mezzo secondo di silenzio, poi una nota che in ogni blocco ha l'altezza data da [midi]. */
    private fun events(midi: (Int) -> Double): List<NoteEvent> {
        val segmenter = Segmenter(config)
        return (0 until 150).mapNotNull { hop ->
            val note = hop - 60
            val hz = if (note < 0) null else 440.0 * Math.pow(2.0, (midi(note) - 69) / 12)
            segmenter.process(Frame(hop, if (note < 0) -90.0 else -50.0, if (note == 0) 5.0 else 0.0, PitchEstimate(hz, 0.95)))
        }
    }

    @Test
    fun `una nota letta un'ottava sopra si corregge subito`() {
        val events = events { if (it < 12) 67.05 else 55.05 }
        assertEquals(listOf(67, 55), events.map { it.pitch.midi })
        assertEquals(listOf(false, true), events.map { it.replacesLast })
        assertEquals(events[0].onsetHop, events[1].onsetHop)
    }

    @Test
    fun `un rumore che oscilla non è una nota, una corda ferma sì`() {
        assertEquals(emptyList(), events { if (it % 2 == 0) 68.3 else 68.6 })
        assertEquals(listOf(68), events { 68.1 + (it % 2) * 0.05 }.map { it.pitch.midi })
    }

    @Test
    fun `il clic non sposta l'attacco della nota`() {
        val click = Click.samples(RATE)
        val random = Random(3)
        for (deviation in listOf(-40, 0, 20, 60)) {
            val beats = List(6) { RATE + it * 36_000 }
            val audio = FloatArray(RATE * 6) { (random.nextFloat() - 0.5f) * 0.0006f }
            for (beat in beats) {
                for (i in click.indices) audio[beat + i] += 0.1f * click[i]
                for (i in 0 until 24_000) {
                    val t = i.toDouble() / RATE
                    audio[beat + deviation * 48 + i] += (0.01 * kotlin.math.exp(-3 * t) * (1..5).sumOf { sin(2 * PI * 110 * it * t) / it }).toFloat()
                }
            }
            val heard = listen(audio).map { it.onsetHop * 480 }
            assertEquals(beats.size, heard.size)
            heard.zip(beats) { onset, beat -> assertTrue(abs((onset - beat) / 48.0 - deviation) <= 12, "scarto $deviation, letto ${(onset - beat) / 48.0}") }
        }
    }

    private companion object {
        private val takes = File(System.getProperty("registrazioni")).let { dir ->
            dir.listFiles { f -> f.extension == "wav" }!!.sorted().map { wav ->
                fun read(f: File) = Properties().apply { f.reader().use(::load) }
                val script = read(File(dir, wav.nameWithoutExtension + ".properties")).getProperty("script")
                val open = listOf(64, 59, 55, 50, 45, 40)
                val expected = read(File(dir, "scripts/$script.script")).getProperty("expected").trim().split(" ").map { open[it[1].digitToInt() - 1] + it.substring(3).toInt() }
                val bytes = ByteBuffer.wrap(wav.readBytes()).order(ByteOrder.LITTLE_ENDIAN)
                var at = 12
                while (String(bytes.array(), at, 4) != "data") at += 8 + bytes.getInt(at + 4)
                Take(wav.name, FloatArray(bytes.getInt(at + 4) / 2) { bytes.getShort(at + 8 + 2 * it) / 32768f }, expected)
            }
        }
    }
}
