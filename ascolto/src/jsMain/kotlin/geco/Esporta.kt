@file:OptIn(ExperimentalJsExport::class)

package geco

import geco.ascolto.Click
import geco.ascolto.ClickFinder
import geco.ascolto.FeatureExtractor
import geco.ascolto.HeldNote
import geco.ascolto.Segmenter
import geco.ascolto.StrumFinder
import geco.ascolto.TriadJudge
import geco.ascolto.WEB_CONFIG
import geco.ascolto.align
import geco.ascolto.assignToBeats
import geco.ascolto.progress
import geco.musica.A4_HZ
import kotlin.math.log2

/** Ciò che la pagina legge dopo ogni blocco di 10 ms. Le altezze sono in semitoni MIDI con i decimali, NaN se non c'è nota. */
@JsExport
class Ascolto {
    private val features = FeatureExtractor(WEB_CONFIG)
    private val segmenter = Segmenter(WEB_CONFIG)
    private val held = HeldNote(WEB_CONFIG)

    var livello = 0.0; private set
    var rumore = 0.0; private set
    var altezza = Double.NaN; private set
    var tenuta = Double.NaN; private set

    /** L'ultima nota riconosciuta: vale quando [senti] risponde vero. L'attacco è il numero del blocco. */
    var nota = 0; private set
    var attacco = 0; private set
    var sicurezza = 0.0; private set

    /** Vero se l'ultima nota prende il posto della precedente, letta un'ottava troppo alta. */
    var corregge = false; private set

    fun senti(blocco: FloatArray): Boolean {
        val frame = features.process(blocco)
        val event = segmenter.process(frame)
        livello = frame.levelDb
        rumore = segmenter.noiseFloorDb ?: frame.levelDb
        val loud = segmenter.calibrated && livello >= rumore + WEB_CONFIG.tunerLevelMarginDb
        val hz = frame.pitch.f0Hz
        altezza = if (hz != null && loud && frame.pitch.confidence >= WEB_CONFIG.tunerMinConfidence) 69 + 12 * log2(hz / A4_HZ) else Double.NaN
        tenuta = held.add(frame, loud) ?: Double.NaN
        if (event == null) return false
        nota = event.pitch.midi
        attacco = event.onsetHop
        sicurezza = event.confidence
        corregge = event.replacesLast
        return true
    }
}

/** Gli accordi: [senti] dopo ogni blocco, e quando risponde un suono si giudica con [confrontaTriade]. */
@JsExport
class Accordi {
    private val finder = StrumFinder(WEB_CONFIG.hopSamples)
    fun senti(blocco: FloatArray, livello: Double, rumore: Double): FloatArray? = finder.add(blocco, livello, rumore)
    fun riparti() = finder.restart()
}

private val judge = TriadJudge(WEB_CONFIG.sampleRate)

/** Un oggetto semplice, per postMessage. */
@JsExport
fun confrontaTriade(audio: FloatArray, attesa: IntArray): dynamic {
    val r = judge.judge(audio, attesa.toList())
    val o = js("({})")
    o.giusta = r.correct
    o.stesseNote = r.sameNotes
    o.manca = r.missing
    o.sentite = r.heard.toTypedArray()
    o.rapporto = r.ratio
    o.equilibrio = r.balance
    o.spiegato = r.explained
    o.rumore = r.noise
    return o
}

@JsExport val FREQUENZA: Int = WEB_CONFIG.sampleRate
@JsExport val BLOCCO: Int = WEB_CONFIG.hopSamples

@JsExport fun clic(): FloatArray = Click.samples(WEB_CONFIG.sampleRate)

private val finder = ClickFinder(WEB_CONFIG.sampleRate)

/** Dove comincia il clic, in campioni, o -1 se non si sente. */
@JsExport fun cercaClic(audio: FloatArray): Int = finder.find(audio)?.offset ?: -1

/** Per ogni passo: [atteso, sentito, esito], con -1 dove manca. */
@JsExport fun confronta(attese: IntArray, sentite: IntArray): Array<Array<Any>> =
    align(attese.toList(), sentite.toList()).map { arrayOf<Any>(it.expected ?: -1, it.heard ?: -1, it.outcome.name) }.toTypedArray()

/** Quante note attese sono già passate. */
@JsExport fun avanzamento(attese: IntArray, sentite: IntArray): Int = progress(attese.toList(), sentite.toList())

/** Il battito di ogni nota, o -1 se è di troppo. */
@JsExport fun battiti(battiti: DoubleArray, attacchi: DoubleArray, distanza: Double): IntArray =
    assignToBeats(battiti.toList(), attacchi.toList(), distanza).map { it ?: -1 }.toIntArray()
