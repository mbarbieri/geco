package geco.ascolto

import geco.musica.A4_HZ
import kotlin.math.log2

/**
 * L'altezza di una nota tenuta, in semitoni MIDI con i decimali. All'attacco una corda è più alta di 5-20 centesimi:
 * perciò conta solo quando le ultime [hops] misure stanno in [spreadCents]. Un vibrato ampio o un bending in corso non sono «tenuti».
 */
class HeldNote(private val config: PipelineConfig, private val hops: Int = 50, private val spreadCents: Double = 25.0) {
    private val recent = ArrayDeque<Double>()

    /** [loud] dice se il suono supera il rumore della stanza. Una misura incerta azzera tutto. */
    fun add(frame: Frame, loud: Boolean): Double? {
        val hz = frame.pitch.f0Hz
        if (hz == null || !loud || frame.pitch.confidence < config.tunerMinConfidence) {
            recent.clear()
            return null
        }
        recent.addLast(69 + 12 * log2(hz / A4_HZ))
        if (recent.size > hops) recent.removeFirst()
        if (recent.size < hops) return null
        val sorted = recent.sorted()
        // I pochi valori estremi sono errori di misura isolati.
        val cut = hops / 10
        return sorted[hops / 2].takeIf { (sorted[hops - 1 - cut] - sorted[cut]) * 100 <= spreadCents }
    }
}
