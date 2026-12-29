package geco.musica

import kotlin.jvm.JvmInline

/** A note with its octave, stored as a MIDI note number (60 = C4, 69 = A4). */
@JvmInline
value class Pitch(val midi: Int) : Comparable<Pitch> {
    init {
        require(midi in 0..127) { "Pitch midi must be in 0..127, was $midi" }
    }

    val pitchClass: PitchClass get() = PitchClass(midi % 12)

    /** Scientific octave number: C4 is middle C, so MIDI 60 is octave 4. */
    val octave: Int get() = midi / 12 - 1

    fun transpose(semitones: Int): Pitch = Pitch(midi + semitones)

    override fun compareTo(other: Pitch): Int = midi.compareTo(other.midi)

    companion object {
        fun of(pitchClass: PitchClass, octave: Int): Pitch = Pitch((octave + 1) * 12 + pitchClass.index)
    }
}

/** A note name without octave: 0 = C, 1 = C#/Db, ... 11 = B. */
@JvmInline
value class PitchClass(val index: Int) {
    init {
        require(index in 0..11) { "PitchClass index must be in 0..11, was $index" }
    }

    /** True for C D E F G A B, false for the five accidentals. */
    val isNatural: Boolean get() = index in NATURAL_INDICES

    companion object {
        val ALL: List<PitchClass> = (0..11).map(::PitchClass)
        private val NATURAL_INDICES = setOf(0, 2, 4, 5, 7, 9, 11)
    }
}
