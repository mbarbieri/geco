package geco.ascolto

/**
 * The room's noise floor: a percentile (10th by default) of the hop levels fed to it over the last
 * `noiseFloorWindowMs` (3 s). Callers feed only idle hops. Shared rule of the segmenter's gate and the Tuner.
 * Immutable: [add] returns the next floor, so the Tuner's pure reducer can keep one in its state.
 */
class NoiseFloor private constructor(
    private val capacity: Int,
    private val percentile: Double,
    private val levels: List<Double>,
) {
    constructor(config: PipelineConfig) : this(
        capacity = config.hops(config.noiseFloorWindowMs).coerceAtLeast(1),
        percentile = config.noiseFloorPercentile,
        levels = emptyList(),
    )

    /** Null until the first level arrives. */
    val floorDb: Double? = levels.sorted().let { sorted ->
        if (sorted.isEmpty()) null else sorted[(sorted.size * percentile / 100.0).toInt().coerceAtMost(sorted.size - 1)]
    }

    fun add(levelDb: Double): NoiseFloor = NoiseFloor(capacity, percentile, (levels + levelDb).takeLast(capacity))
}
