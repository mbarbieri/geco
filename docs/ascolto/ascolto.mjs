import {
  protoOf180f3jzyo7rfj as protoOf,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  ArrayList_init_$Create$2byt5m5yn22yy as ArrayList_init_$Create$,
  Unit_instancev9v8hjid95df as Unit_instance,
  VOID3gxj6tk5isa35 as VOID,
  numberToInt1ygmcfwhs2fkq as numberToInt,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  getNumberHashCode2l4nbdcihl25f as getNumberHashCode,
  equals2au1ep9vhcato as equals,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  numberRangeToNumber25vse2rgp6rs8 as numberRangeToNumber,
  step18s9qzr5xwxat as step,
  NoSuchElementException_init_$Create$3vc5gjbsu98p9 as NoSuchElementException_init_$Create$,
  compareTo3ankvs086tmwq as compareTo,
  Enum3alwj03lh1n41 as Enum,
  ArrayList_init_$Create$37gc04va6yfo2 as ArrayList_init_$Create$_0,
  abs1kdzbjes1idip as abs,
  asReversed2y2qzr7vrqd5 as asReversed,
  get_indices3txodfl5wuu5j as get_indices,
  listOfvhqybd2zx248 as listOf,
  plus310ted5e4i90h as plus,
  toString1pkumu07cwy4m as toString,
  IllegalArgumentException_init_$Create$i4126l9nkbuo as IllegalArgumentException_init_$Create$,
  arrayCopytctsywo3h7gj as arrayCopy,
  generateSequence118suk3hffuuw as generateSequence,
  takeWhile17zwcj046i086 as takeWhile,
  toListx6x8nvfmvvht as toList,
  until1jbpn0z3f8lbg as until,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  roundToInt1ue8x8yshtznx as roundToInt,
  coerceIn10f36k81le1mm as coerceIn,
  sum30gqr1hfydrbh as sum,
  coerceAtLeast2bkz8m9ik7hep as coerceAtLeast,
  emptyList1g2z5xcrvp2zy as emptyList,
  objectCreate1ve4bgxiu4x98 as objectCreate,
  sorted354mfsiv4s7x5 as sorted,
  coerceAtMost322komnqp70ag as coerceAtMost,
  plus20p0vtfmu0596 as plus_0,
  takeLasttm5u17ojwaaq as takeLast,
  ArrayDeque_init_$Create$2a6nvm4sg6y2g as ArrayDeque_init_$Create$,
  setOf45ia9pnfhe90 as setOf,
  getBooleanHashCode1bbj3u6b3v0a7 as getBooleanHashCode,
  hashCodeq5arwsb9dgti as hashCode,
  max3idzx6y8yn3fk as max,
  min1hp1v7yf4yjv0 as min,
  Collection1k04j3hzsbod0 as Collection,
  isInterface3d6p8outrmvmk as isInterface,
  average1u332mxgzjdwv as average,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
  coerceIn1xblvmyr0tby6 as coerceIn_0,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  Comparable198qfk8pnblz0 as Comparable,
  toList2z3tifmtru5ra as toList_0,
  copyToArray2j022khrow2yi as copyToArray,
  toList2enan2cfix0ie as toList_1,
  toIntArray2d4xwvtjb01mq as toIntArray,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
var log10 = Math.log10;
var log2 = Math.log2;
//endregion
//region block: pre-declaration
initMetadataForClass(Biquad, 'Biquad');
initMetadataForObject(Click, 'Click');
initMetadataForClass(FoundClick, 'FoundClick');
initMetadataForCompanion(Companion);
initMetadataForClass(ClickFinder, 'ClickFinder');
initMetadataForClass(Outcome, 'Outcome', VOID, Enum);
initMetadataForClass(Match, 'Match');
initMetadataForClass(Frame, 'Frame');
initMetadataForCompanion(Companion_0);
initMetadataForClass(FeatureExtractor, 'FeatureExtractor');
initMetadataForClass(SpectralFlux, 'SpectralFlux');
initMetadataForClass(NoiseFloor, 'NoiseFloor');
initMetadataForClass(HeldNote, 'HeldNote');
initMetadataForClass(PipelineConfig, 'PipelineConfig', PipelineConfig);
initMetadataForClass(NoteEvent, 'NoteEvent');
initMetadataForObject(Idle, 'Idle');
initMetadataForObject(Tail, 'Tail');
initMetadataForClass(Pending, 'Pending');
initMetadataForClass(Held, 'Held');
initMetadataForClass(LegatoCandidate, 'LegatoCandidate');
initMetadataForCompanion(Companion_1);
initMetadataForClass(Segmenter, 'Segmenter');
initMetadataForClass(PitchEstimate, 'PitchEstimate');
initMetadataForClass(YinDetector, 'YinDetector');
initMetadataForCompanion(Companion_2);
initMetadataForClass(Pitch, 'Pitch', VOID, VOID, [Comparable]);
initMetadataForClass(Ascolto, 'Ascolto', Ascolto);
//endregion
function Biquad(b0, b1, b2, a1, a2) {
  this.b6_1 = b0;
  this.c6_1 = b1;
  this.d6_1 = b2;
  this.e6_1 = a1;
  this.f6_1 = a2;
  this.g6_1 = 0.0;
  this.h6_1 = 0.0;
  this.i6_1 = 0.0;
  this.j6_1 = 0.0;
}
protoOf(Biquad).k6 = function (x) {
  var y = this.b6_1 * x + this.c6_1 * this.g6_1 + this.d6_1 * this.h6_1 - this.e6_1 * this.i6_1 - this.f6_1 * this.j6_1;
  this.h6_1 = this.g6_1;
  this.g6_1 = x;
  this.j6_1 = this.i6_1;
  this.i6_1 = y;
  return y;
};
function highPassFilter(sampleRate, cutoffHz) {
  // Inline function 'kotlin.math.cos' call
  var x = 2 * 3.141592653589793 * cutoffHz / sampleRate;
  var cosine = Math.cos(x);
  return butterworth(sampleRate, cutoffHz, (1 + cosine) / 2, -(1 + cosine));
}
function lowPassFilter(sampleRate, cutoffHz) {
  // Inline function 'kotlin.math.cos' call
  var x = 2 * 3.141592653589793 * cutoffHz / sampleRate;
  var cosine = Math.cos(x);
  return butterworth(sampleRate, cutoffHz, (1 - cosine) / 2, 1 - cosine);
}
function steepLowPassFilter(sampleRate, cutoffHz, order) {
  // Inline function 'kotlin.math.cos' call
  var x = 2 * 3.141592653589793 * cutoffHz / sampleRate;
  var cosine = Math.cos(x);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = order / 2 | 0;
  var list = ArrayList_init_$Create$(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = (1 - cosine) / 2;
      var tmp_0 = 1 - cosine;
      // Inline function 'kotlin.math.cos' call
      var x_0 = 3.141592653589793 * (imul(2, index) + 1 | 0) / imul(2, order);
      var tmp$ret$6 = Math.cos(x_0);
      var tmp$ret$5 = butterworth(sampleRate, cutoffHz, tmp, tmp_0, 1 / (2 * tmp$ret$6));
      list.e(tmp$ret$5);
    }
     while (inductionVariable < size);
  return list;
}
function butterworth(sampleRate, cutoffHz, b0, b1, q) {
  var tmp;
  if (q === VOID) {
    // Inline function 'kotlin.math.sqrt' call
    tmp = 1 / Math.sqrt(2.0);
  } else {
    tmp = q;
  }
  q = tmp;
  var omega = 2 * 3.141592653589793 * cutoffHz / sampleRate;
  // Inline function 'kotlin.math.sin' call
  var alpha = Math.sin(omega) / (2 * q);
  var a0 = 1 + alpha;
  var tmp_0 = b0 / a0;
  var tmp_1 = b1 / a0;
  var tmp_2 = b0 / a0;
  // Inline function 'kotlin.math.cos' call
  var tmp$ret$2 = Math.cos(omega);
  return new Biquad(tmp_0, tmp_1, tmp_2, -2 * tmp$ret$2 / a0, (1 - alpha) / a0);
}
function Click$samples$lambda(it) {
  // Inline function 'kotlin.math.cos' call
  return Math.cos(it);
}
function Click() {
  this.l6_1 = 6000.0;
  this.m6_1 = 10000.0;
  this.n6_1 = 0.02;
}
protoOf(Click).o6 = function (sampleRate) {
  return this.p6(sampleRate, Click$samples$lambda);
};
protoOf(Click).p6 = function (sampleRate, wave) {
  var size = numberToInt(sampleRate * 0.02);
  var tmp = 0;
  var tmp_0 = new Float32Array(size);
  while (tmp < size) {
    var tmp_1 = tmp;
    var t = tmp_1 / sampleRate;
    var phase = 2 * 3.141592653589793 * (6000.0 * t + (10000.0 - 6000.0) * t * t / (2 * 0.02));
    // Inline function 'kotlin.math.cos' call
    var x = 2 * 3.141592653589793 * tmp_1 / (size - 1 | 0);
    var fade = 0.5 - 0.5 * Math.cos(x);
    tmp_0[tmp_1] = fade * wave(phase);
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
};
var Click_instance;
function Click_getInstance() {
  return Click_instance;
}
function FoundClick(offset, likeness) {
  this.q6_1 = offset;
  this.r6_1 = likeness;
}
protoOf(FoundClick).toString = function () {
  return 'FoundClick(offset=' + this.q6_1 + ', likeness=' + this.r6_1 + ')';
};
protoOf(FoundClick).hashCode = function () {
  var result = this.q6_1;
  result = imul(result, 31) + getNumberHashCode(this.r6_1) | 0;
  return result;
};
protoOf(FoundClick).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FoundClick))
    return false;
  if (!(this.q6_1 === other.q6_1))
    return false;
  if (!equals(this.r6_1, other.r6_1))
    return false;
  return true;
};
function Companion() {
  this.s6_1 = 3;
  this.t6_1 = 4000.0;
  this.u6_1 = 0.45;
}
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function ClickFinder$cosine$lambda(it) {
  // Inline function 'kotlin.math.cos' call
  return Math.cos(it);
}
function ClickFinder$sine$lambda(it) {
  // Inline function 'kotlin.math.sin' call
  return Math.sin(it);
}
function find$strength(this$0, high, start) {
  var a = 0.0;
  var b = 0.0;
  var inductionVariable = 0;
  var last = this$0.w6_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = high[start + i | 0];
      a = a + x * this$0.w6_1[i];
      b = b + x * this$0.x6_1[i];
    }
     while (inductionVariable <= last);
  // Inline function 'kotlin.math.sqrt' call
  var x_0 = a * a + b * b;
  return Math.sqrt(x_0);
}
function find$likeness(this$0, sums, start, strength) {
  // Inline function 'kotlin.math.sqrt' call
  var x = this$0.y6_1 * (sums[start + this$0.w6_1.length | 0] - sums[start]) + 1.0E-12;
  return strength / Math.sqrt(x);
}
function find$score(this$0, high, sums, start) {
  // Inline function 'kotlin.let' call
  var it = find$strength(this$0, high, start);
  return it * find$likeness(this$0, sums, start, it);
}
function ClickFinder(sampleRate) {
  this.v6_1 = sampleRate;
  var tmp = this;
  var tmp_0 = Click_instance;
  tmp.w6_1 = tmp_0.p6(this.v6_1, ClickFinder$cosine$lambda);
  var tmp_1 = this;
  var tmp_2 = Click_instance;
  tmp_1.x6_1 = tmp_2.p6(this.v6_1, ClickFinder$sine$lambda);
  var tmp_3 = this;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var indexedObject = this.w6_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var tmp_4 = sum;
    sum = tmp_4 + element * element;
  }
  tmp_3.y6_1 = sum;
}
protoOf(ClickFinder).z6 = function (audio) {
  var last = audio.length - this.w6_1.length | 0;
  if (last <= 0)
    return null;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$(2);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 2)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = highPassFilter(this.v6_1, 4000.0);
      list.e(tmp$ret$4);
    }
     while (inductionVariable < 2);
  var filters = list;
  var tmp = 0;
  var tmp_0 = audio.length;
  var tmp_1 = new Float32Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    // Inline function 'kotlin.collections.fold' call
    var accumulator = audio[tmp_2];
    var _iterator__ex2g4s = filters.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var x = accumulator;
      accumulator = element.k6(x);
    }
    tmp_1[tmp_2] = accumulator;
    tmp = tmp + 1 | 0;
  }
  var high = tmp_1;
  var sums = new Float64Array(audio.length + 1 | 0);
  var inductionVariable_0 = 0;
  var last_0 = high.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      sums[i + 1 | 0] = sums[i] + high[i] * high[i];
    }
     while (inductionVariable_0 <= last_0);
  var tmp0 = step(numberRangeToNumber(0, last), 3);
  var tmp$ret$8;
  $l$block: {
    // Inline function 'kotlin.collections.maxBy' call
    var iterator = tmp0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$8 = maxElem;
      break $l$block;
    }
    var p0 = maxElem;
    var maxValue = find$score(this, high, sums, p0);
    do {
      var e = iterator.i();
      var v = find$score(this, high, sums, e);
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$8 = maxElem;
  }
  var best = tmp$ret$8;
  // Inline function 'kotlin.math.max' call
  var b = best - 3 | 0;
  var tmp_3 = Math.max(0, b);
  // Inline function 'kotlin.comparisons.minOf' call
  var b_0 = best + 3 | 0;
  var tmp$ret$12 = Math.min(last, b_0);
  var tmp0_0 = numberRangeToNumber(tmp_3, tmp$ret$12);
  var tmp$ret$13;
  $l$block_0: {
    // Inline function 'kotlin.collections.maxBy' call
    var iterator_0 = tmp0_0.g();
    if (!iterator_0.h())
      throw NoSuchElementException_init_$Create$();
    var maxElem_0 = iterator_0.i();
    if (!iterator_0.h()) {
      tmp$ret$13 = maxElem_0;
      break $l$block_0;
    }
    var p0_0 = maxElem_0;
    var maxValue_0 = find$score(this, high, sums, p0_0);
    do {
      var e_0 = iterator_0.i();
      var v_0 = find$score(this, high, sums, e_0);
      if (compareTo(maxValue_0, v_0) < 0) {
        maxElem_0 = e_0;
        maxValue_0 = v_0;
      }
    }
     while (iterator_0.h());
    tmp$ret$13 = maxElem_0;
  }
  var offset = tmp$ret$13;
  // Inline function 'kotlin.takeIf' call
  var this_0 = new FoundClick(offset, find$likeness(this, sums, offset, find$strength(this, high, offset)));
  var tmp_4;
  if (this_0.r6_1 >= 0.45) {
    tmp_4 = this_0;
  } else {
    tmp_4 = null;
  }
  return tmp_4;
};
var Outcome_CORRECT_instance;
var Outcome_OCTAVE_instance;
var Outcome_WRONG_instance;
var Outcome_MISSED_instance;
var Outcome_EXTRA_instance;
var Outcome_entriesInitialized;
function Outcome_initEntries() {
  if (Outcome_entriesInitialized)
    return Unit_instance;
  Outcome_entriesInitialized = true;
  Outcome_CORRECT_instance = new Outcome('CORRECT', 0);
  Outcome_OCTAVE_instance = new Outcome('OCTAVE', 1);
  Outcome_WRONG_instance = new Outcome('WRONG', 2);
  Outcome_MISSED_instance = new Outcome('MISSED', 3);
  Outcome_EXTRA_instance = new Outcome('EXTRA', 4);
}
function Outcome(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Match(expected, heard, outcome) {
  this.a7_1 = expected;
  this.b7_1 = heard;
  this.c7_1 = outcome;
}
protoOf(Match).toString = function () {
  return 'Match(expected=' + this.a7_1 + ', heard=' + this.b7_1 + ', outcome=' + this.c7_1.toString() + ')';
};
protoOf(Match).hashCode = function () {
  var result = this.a7_1 == null ? 0 : this.a7_1;
  result = imul(result, 31) + (this.b7_1 == null ? 0 : this.b7_1) | 0;
  result = imul(result, 31) + this.c7_1.hashCode() | 0;
  return result;
};
protoOf(Match).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Match))
    return false;
  if (!(this.a7_1 == other.a7_1))
    return false;
  if (!(this.b7_1 == other.b7_1))
    return false;
  if (!this.c7_1.equals(other.c7_1))
    return false;
  return true;
};
function costs(expected, heard) {
  var tmp = 0;
  var tmp_0 = expected.j() + 1 | 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_1 = Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    var tmp_3 = 0;
    var tmp_4 = heard.j() + 1 | 0;
    var tmp_5 = new Int32Array(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      tmp_5[tmp_6] = tmp_2 === 0 ? tmp_6 : tmp_6 === 0 ? tmp_2 : 0;
      tmp_3 = tmp_3 + 1 | 0;
    }
    tmp_1[tmp_2] = tmp_5;
    tmp = tmp + 1 | 0;
  }
  var cost = tmp_1;
  var inductionVariable = 1;
  var last = expected.j();
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 1;
      var last_0 = heard.j();
      if (inductionVariable_0 <= last_0)
        do {
          var j = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var swap = cost[i - 1 | 0][j - 1 | 0] + (expected.m(i - 1 | 0) === heard.m(j - 1 | 0) ? 0 : 1) | 0;
          var tmp_7 = cost[i];
          var tmp2 = cost[i - 1 | 0][j] + 1 | 0;
          // Inline function 'kotlin.comparisons.minOf' call
          var c = cost[i][j - 1 | 0] + 1 | 0;
          tmp_7[j] = Math.min(swap, tmp2, c);
        }
         while (!(j === last_0));
    }
     while (!(i === last));
  return cost;
}
function progress(expected, heard) {
  var cost = costs(expected, heard);
  var tmp0 = numberRangeToNumber(0, expected.j());
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minBy' call
    var iterator = tmp0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$0 = minElem;
      break $l$block;
    }
    var minValue = cost[minElem][heard.j()];
    do {
      var e = iterator.i();
      var v = cost[e][heard.j()];
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$0 = minElem;
  }
  return tmp$ret$0;
}
function align(expected, heard) {
  var cost = costs(expected, heard);
  var matches = ArrayList_init_$Create$_0();
  var i = expected.j();
  var j = heard.j();
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && cost[i][j] === align$swap(cost, expected, heard, i, j)) {
      i = i - 1 | 0;
      j = j - 1 | 0;
      var gap = abs(expected.m(i) - heard.m(j) | 0);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Match(i, j, gap === 0 ? Outcome_CORRECT_getInstance() : (gap % 12 | 0) === 0 ? Outcome_OCTAVE_getInstance() : Outcome_WRONG_getInstance());
      matches.e(element);
    } else if (i > 0 && cost[i][j] === (cost[i - 1 | 0][j] + 1 | 0)) {
      i = i - 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new Match(i, null, Outcome_MISSED_getInstance());
      matches.e(element_0);
    } else {
      j = j - 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = new Match(null, j, Outcome_EXTRA_getInstance());
      matches.e(element_1);
    }
  }
  return asReversed(matches);
}
function assignToBeats(beats, onsets, reach) {
  // Inline function 'kotlin.collections.MutableList' call
  var size = onsets.j();
  var list = ArrayList_init_$Create$(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.e(null);
    }
     while (inductionVariable < size);
  var result = list;
  var inductionVariable_0 = 0;
  var last = beats.j() - 1 | 0;
  if (inductionVariable_0 <= last)
    do {
      var b = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices(onsets);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$_0();
      var inductionVariable_1 = tmp0.p_1;
      var last_0 = tmp0.q_1;
      if (inductionVariable_1 <= last_0)
        do {
          var element = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var it = element;
          var tmp;
          if (result.m(it) == null) {
            // Inline function 'kotlin.math.abs' call
            var x = onsets.m(it) - beats.m(b);
            tmp = Math.abs(x) <= reach;
          } else {
            tmp = false;
          }
          if (tmp) {
            destination.e(element);
          }
        }
         while (!(element === last_0));
      var tmp$ret$8;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination.g();
        if (!iterator.h()) {
          tmp$ret$8 = null;
          break $l$block_0;
        }
        var minElem = iterator.i();
        if (!iterator.h()) {
          tmp$ret$8 = minElem;
          break $l$block_0;
        }
        var it_0 = minElem;
        // Inline function 'kotlin.math.abs' call
        var x_0 = onsets.m(it_0) - beats.m(b);
        var minValue = Math.abs(x_0);
        do {
          var e = iterator.i();
          // Inline function 'kotlin.math.abs' call
          var x_1 = onsets.m(e) - beats.m(b);
          var v = Math.abs(x_1);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.h());
        tmp$ret$8 = minElem;
      }
      var nearest = tmp$ret$8;
      if (!(nearest == null)) {
        result.k1(nearest, b);
      }
    }
     while (inductionVariable_0 <= last);
  return result;
}
function align$swap(cost, $expected, $heard, i, j) {
  return cost[i - 1 | 0][j - 1 | 0] + ($expected.m(i - 1 | 0) === $heard.m(j - 1 | 0) ? 0 : 1) | 0;
}
function Outcome_CORRECT_getInstance() {
  Outcome_initEntries();
  return Outcome_CORRECT_instance;
}
function Outcome_OCTAVE_getInstance() {
  Outcome_initEntries();
  return Outcome_OCTAVE_instance;
}
function Outcome_WRONG_getInstance() {
  Outcome_initEntries();
  return Outcome_WRONG_instance;
}
function Outcome_MISSED_getInstance() {
  Outcome_initEntries();
  return Outcome_MISSED_instance;
}
function Outcome_EXTRA_getInstance() {
  Outcome_initEntries();
  return Outcome_EXTRA_instance;
}
function Frame(hop, levelDb, flux, pitch) {
  this.d7_1 = hop;
  this.e7_1 = levelDb;
  this.f7_1 = flux;
  this.g7_1 = pitch;
}
protoOf(Frame).toString = function () {
  return 'Frame(hop=' + this.d7_1 + ', levelDb=' + this.e7_1 + ', flux=' + this.f7_1 + ', pitch=' + this.g7_1.toString() + ')';
};
protoOf(Frame).hashCode = function () {
  var result = this.d7_1;
  result = imul(result, 31) + getNumberHashCode(this.e7_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.f7_1) | 0;
  result = imul(result, 31) + this.g7_1.hashCode() | 0;
  return result;
};
protoOf(Frame).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Frame))
    return false;
  if (!(this.d7_1 === other.d7_1))
    return false;
  if (!equals(this.e7_1, other.e7_1))
    return false;
  if (!equals(this.f7_1, other.f7_1))
    return false;
  if (!this.g7_1.equals(other.g7_1))
    return false;
  return true;
};
function Companion_0() {
  this.h7_1 = 1.0E-12;
}
var Companion_instance_0;
function Companion_getInstance_0() {
  return Companion_instance_0;
}
function FeatureExtractor(config) {
  this.i7_1 = config;
  this.j7_1 = this.i7_1.j9();
  var tmp = this;
  var tmp0 = this.i7_1.y7_1;
  // Inline function 'kotlin.math.max' call
  var b = this.i7_1.c8_1;
  tmp.k7_1 = Math.max(tmp0, b);
  this.l7_1 = new Float32Array(this.k7_1);
  this.m7_1 = new Float32Array(this.i7_1.y7_1);
  this.n7_1 = highPassFilter(this.i7_1.s7_1, this.i7_1.u7_1);
  this.o7_1 = plus(listOf(lowPassFilter(this.i7_1.s7_1, this.i7_1.v7_1)), steepLowPassFilter(this.i7_1.s7_1, this.i7_1.w7_1, this.i7_1.x7_1));
  this.p7_1 = new YinDetector(this.i7_1);
  this.q7_1 = new SpectralFlux(this.i7_1);
  this.r7_1 = 0;
}
protoOf(FeatureExtractor).k9 = function (hop) {
  // Inline function 'kotlin.require' call
  if (!(hop.length === this.j7_1)) {
    var message = 'a hop must hold ' + this.j7_1 + ' samples, got ' + hop.length;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  var tmp0 = this.l7_1;
  var tmp2 = this.l7_1;
  var tmp6 = this.j7_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = this.k7_1;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(tmp, tmp2, 0, tmp6, endIndex);
  var energy = 0.0;
  var inductionVariable = 0;
  var last = this.j7_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp0_0 = this.o7_1;
      // Inline function 'kotlin.collections.fold' call
      var accumulator = this.n7_1.k6(hop[i]);
      var _iterator__ex2g4s = tmp0_0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        var x = accumulator;
        accumulator = element.k6(x);
      }
      var filtered = accumulator;
      this.l7_1[(this.k7_1 - this.j7_1 | 0) + i | 0] = filtered;
      energy = energy + filtered * filtered;
    }
     while (inductionVariable < last);
  // Inline function 'kotlin.math.log10' call
  var x_0 = energy / this.j7_1 + 1.0E-12;
  var levelDb = 10.0 * log10(x_0);
  var fluxValue = this.q7_1.v9(this.l7_1, this.k7_1 - this.i7_1.c8_1 | 0);
  var tmp0_1 = this.l7_1;
  var tmp2_0 = this.m7_1;
  var tmp6_0 = this.k7_1 - this.i7_1.y7_1 | 0;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = this.k7_1;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_0 = tmp0_1;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(tmp_0, tmp2_0, 0, tmp6_0, endIndex_0);
  var pitch = this.p7_1.da(this.m7_1);
  var _unary__edvuaz = this.r7_1;
  this.r7_1 = _unary__edvuaz + 1 | 0;
  return new Frame(_unary__edvuaz, levelDb, fluxValue, pitch);
};
function SpectralFlux(config) {
  this.l9_1 = config.c8_1;
  this.m9_1 = config.f8_1;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.l9_1;
  var tmp_2 = new Float64Array(tmp_1);
  while (tmp_0 < tmp_1) {
    var tmp_3 = tmp_0;
    // Inline function 'kotlin.math.cos' call
    var x = 2 * 3.141592653589793 * tmp_3 / this.l9_1;
    tmp_2[tmp_3] = 0.5 - 0.5 * Math.cos(x);
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.n9_1 = tmp_2;
  this.o9_1 = new Float64Array(this.l9_1);
  this.p9_1 = new Float64Array(this.l9_1);
  this.q9_1 = new Float64Array((this.l9_1 / 2 | 0) + 1 | 0);
  this.r9_1 = semitoneFilterbank(config.s7_1, this.l9_1, config.d8_1, config.e8_1);
  this.s9_1 = new Float64Array(this.r9_1.j());
  this.t9_1 = new Float64Array(this.r9_1.j());
  this.u9_1 = false;
  // Inline function 'kotlin.require' call
  if (!(this.l9_1 > 0 && (this.l9_1 & (this.l9_1 - 1 | 0)) === 0)) {
    var message = 'fluxWindow must be a power of two, was ' + this.l9_1;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
}
protoOf(SpectralFlux).v9 = function (samples, offset) {
  var inductionVariable = 0;
  var last = this.l9_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.o9_1[i] = samples[offset + i | 0] * this.n9_1[i];
      this.p9_1[i] = 0.0;
    }
     while (inductionVariable < last);
  fft(this.o9_1, this.p9_1);
  var inductionVariable_0 = 0;
  var last_0 = this.q9_1.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var k = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'kotlin.math.sqrt' call
      var x = this.o9_1[k] * this.o9_1[k] + this.p9_1[k] * this.p9_1[k];
      var tmp$ret$0 = Math.sqrt(x);
      this.q9_1[k] = tmp$ret$0;
    }
     while (inductionVariable_0 <= last_0);
  var iterator = this.r9_1.g();
  var index = 0;
  while (iterator.h()) {
    var band = index;
    index = index + 1 | 0;
    var weights = iterator.i();
    var sum = 0.0;
    var inductionVariable_1 = 0;
    var last_1 = weights.length - 1 | 0;
    if (inductionVariable_1 <= last_1)
      do {
        var k_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (!(weights[k_0] === 0.0))
          sum = sum + weights[k_0] * this.q9_1[k_0];
      }
       while (inductionVariable_1 <= last_1);
    var tmp = this.t9_1;
    // Inline function 'kotlin.math.ln' call
    var x_0 = 1.0 + this.m9_1 * sum;
    tmp[band] = Math.log(x_0);
  }
  var flux = 0.0;
  if (this.u9_1) {
    var inductionVariable_2 = 0;
    var last_2 = this.t9_1.length - 1 | 0;
    if (inductionVariable_2 <= last_2)
      do {
        var band_0 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var tmp_0 = flux;
        // Inline function 'kotlin.math.max' call
        var b = this.t9_1[band_0] - this.s9_1[band_0];
        flux = tmp_0 + Math.max(0.0, b);
      }
       while (inductionVariable_2 <= last_2);
  }
  var swap = this.s9_1;
  this.s9_1 = this.t9_1;
  this.t9_1 = swap;
  this.u9_1 = true;
  return flux;
};
function semitoneFilterbank(sampleRate, fftSize, minHz, maxHz) {
  var binHz = sampleRate / fftSize;
  var binCount = (fftSize / 2 | 0) + 1 | 0;
  var tmp = generateSequence(minHz, semitoneFilterbank$lambda);
  var centers = toList(takeWhile(tmp, semitoneFilterbank$lambda_0(maxHz)));
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(1, centers.j() - 1 | 0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.p_1;
  var last = this_0.q_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var band = item;
      var low = centers.m(band - 1 | 0);
      var mid = centers.m(band);
      var high = centers.m(band + 1 | 0);
      var tmp_0 = 0;
      var tmp_1 = new Float64Array(binCount);
      while (tmp_0 < binCount) {
        var tmp_2 = tmp_0;
        var hz = tmp_2 * binHz;
        tmp_1[tmp_2] = (low <= hz ? hz <= mid : false) ? (hz - low) / (mid - low) : (mid <= hz ? hz <= high : false) ? (high - hz) / (high - mid) : 0.0;
        tmp_0 = tmp_0 + 1 | 0;
      }
      var weights = tmp_1;
      if (sum(weights) === 0.0) {
        weights[coerceIn(roundToInt(mid / binHz), 0, binCount - 1 | 0)] = 1.0;
      }
      destination.e(weights);
    }
     while (!(item === last));
  return destination;
}
function fft(real, imaginary) {
  var n = real.length;
  var j = 0;
  var inductionVariable = 1;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var bit = n >> 1;
      while (!((j & bit) === 0)) {
        j = j ^ bit;
        bit = bit >> 1;
      }
      j = j ^ bit;
      if (i < j) {
        var swap = real[i];
        real[i] = real[j];
        real[j] = swap;
        swap = imaginary[i];
        imaginary[i] = imaginary[j];
        imaginary[j] = swap;
      }
    }
     while (inductionVariable < n);
  var length = 2;
  while (length <= n) {
    var angle = -2 * 3.141592653589793 / length;
    // Inline function 'kotlin.math.cos' call
    var stepReal = Math.cos(angle);
    // Inline function 'kotlin.math.sin' call
    var stepImaginary = Math.sin(angle);
    var start = 0;
    while (start < n) {
      var twiddleReal = 1.0;
      var twiddleImaginary = 0.0;
      var inductionVariable_0 = 0;
      var last = length / 2 | 0;
      if (inductionVariable_0 < last)
        do {
          var k = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var a = start + k | 0;
          var b = a + (length / 2 | 0) | 0;
          var productReal = real[b] * twiddleReal - imaginary[b] * twiddleImaginary;
          var productImaginary = real[b] * twiddleImaginary + imaginary[b] * twiddleReal;
          real[b] = real[a] - productReal;
          imaginary[b] = imaginary[a] - productImaginary;
          real[a] = real[a] + productReal;
          imaginary[a] = imaginary[a] + productImaginary;
          var nextReal = twiddleReal * stepReal - twiddleImaginary * stepImaginary;
          twiddleImaginary = twiddleReal * stepImaginary + twiddleImaginary * stepReal;
          twiddleReal = nextReal;
        }
         while (inductionVariable_0 < last);
      start = start + length | 0;
    }
    length = length << 1;
  }
}
function semitoneFilterbank$lambda(it) {
  // Inline function 'kotlin.math.pow' call
  var x = 1.0 / 12;
  return it * Math.pow(2.0, x);
}
function semitoneFilterbank$lambda_0($maxHz) {
  return function (it) {
    return it <= $maxHz;
  };
}
function NoiseFloor_init_$Init$(config, $this) {
  NoiseFloor.call($this, coerceAtLeast(config.ea(config.u8_1), 1), config.t8_1, emptyList());
  return $this;
}
function NoiseFloor_init_$Create$(config) {
  return NoiseFloor_init_$Init$(config, objectCreate(protoOf(NoiseFloor)));
}
function NoiseFloor(capacity, percentile, levels) {
  this.fa_1 = capacity;
  this.ga_1 = percentile;
  this.ha_1 = levels;
  var tmp = this;
  // Inline function 'kotlin.let' call
  var sorted_0 = sorted(this.ha_1);
  tmp.ia_1 = sorted_0.n() ? null : sorted_0.m(coerceAtMost(numberToInt(sorted_0.j() * this.ga_1 / 100.0), sorted_0.j() - 1 | 0));
}
protoOf(NoiseFloor).ja = function (levelDb) {
  return new NoiseFloor(this.fa_1, this.ga_1, takeLast(plus_0(this.ha_1, levelDb), this.fa_1));
};
function HeldNote(config, hops, spreadCents) {
  hops = hops === VOID ? 50 : hops;
  spreadCents = spreadCents === VOID ? 25.0 : spreadCents;
  this.ka_1 = config;
  this.la_1 = hops;
  this.ma_1 = spreadCents;
  this.na_1 = ArrayDeque_init_$Create$();
}
protoOf(HeldNote).oa = function (frame, loud) {
  var hz = frame.g7_1.pa_1;
  if (hz == null || !loud || frame.g7_1.qa_1 < this.ka_1.d9_1) {
    this.na_1.u4();
    return null;
  }
  // Inline function 'kotlin.math.log2' call
  var x = hz / 440.0;
  var tmp$ret$0 = log2(x);
  this.na_1.s4(69 + 12 * tmp$ret$0);
  if (this.na_1.m4_1 > this.la_1) {
    this.na_1.t4();
  }
  if (this.na_1.m4_1 < this.la_1)
    return null;
  var sorted_0 = sorted(this.na_1);
  var cut = this.la_1 / 10 | 0;
  // Inline function 'kotlin.takeIf' call
  var this_0 = sorted_0.m(this.la_1 / 2 | 0);
  var tmp;
  if ((sorted_0.m((this.la_1 - 1 | 0) - cut | 0) - sorted_0.m(cut)) * 100 <= this.ma_1) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
};
function get_WEB_CONFIG() {
  _init_properties_PipelineConfig_kt__svuuc();
  return WEB_CONFIG;
}
var WEB_CONFIG;
function PipelineConfig(sampleRate, hopMs, inputHighPassHz, inputLowPassHz, clickLowPassHz, clickLowPassOrder, yinWindow, yinThreshold, minFrequencyHz, maxFrequencyHz, fluxWindow, fluxMinHz, fluxMaxHz, fluxLambda, fluxW1, fluxW3, fluxDelta, repluckRiseDb, minIoiMs, pitchedMinConfidence, attackSkipMs, confirmFrames, confirmSpreadCents, pendingTimeoutMs, gateOpenMarginDb, gateCloseMarginDb, gateCloseHoldMs, noiseFloorPercentile, noiseFloorWindowMs, calibrationMs, releaseDropDb, legatoEnabled, legatoConfirmMs, legatoIgnoredJumpSemitones, steadySpreadCents, octaveFixMs, octaveFixFrames, tunerMinConfidence, tunerLevelMarginDb, tunerMedianFrames, tunerInTuneCents, tunerOutOfTuneCents, tunerHoldMs) {
  sampleRate = sampleRate === VOID ? 48000 : sampleRate;
  hopMs = hopMs === VOID ? 10.0 : hopMs;
  inputHighPassHz = inputHighPassHz === VOID ? 60.0 : inputHighPassHz;
  inputLowPassHz = inputLowPassHz === VOID ? 3000.0 : inputLowPassHz;
  clickLowPassHz = clickLowPassHz === VOID ? 3500.0 : clickLowPassHz;
  clickLowPassOrder = clickLowPassOrder === VOID ? 0 : clickLowPassOrder;
  yinWindow = yinWindow === VOID ? 2048 : yinWindow;
  yinThreshold = yinThreshold === VOID ? 0.15 : yinThreshold;
  minFrequencyHz = minFrequencyHz === VOID ? 70.0 : minFrequencyHz;
  maxFrequencyHz = maxFrequencyHz === VOID ? 1400.0 : maxFrequencyHz;
  fluxWindow = fluxWindow === VOID ? 1024 : fluxWindow;
  fluxMinHz = fluxMinHz === VOID ? 70.0 : fluxMinHz;
  fluxMaxHz = fluxMaxHz === VOID ? 8000.0 : fluxMaxHz;
  fluxLambda = fluxLambda === VOID ? 1.0 : fluxLambda;
  fluxW1 = fluxW1 === VOID ? 3 : fluxW1;
  fluxW3 = fluxW3 === VOID ? 8 : fluxW3;
  fluxDelta = fluxDelta === VOID ? 0.1 : fluxDelta;
  repluckRiseDb = repluckRiseDb === VOID ? 4.5 : repluckRiseDb;
  minIoiMs = minIoiMs === VOID ? 50.0 : minIoiMs;
  pitchedMinConfidence = pitchedMinConfidence === VOID ? 0.8 : pitchedMinConfidence;
  attackSkipMs = attackSkipMs === VOID ? 30.0 : attackSkipMs;
  confirmFrames = confirmFrames === VOID ? 5 : confirmFrames;
  confirmSpreadCents = confirmSpreadCents === VOID ? 40.0 : confirmSpreadCents;
  pendingTimeoutMs = pendingTimeoutMs === VOID ? 350.0 : pendingTimeoutMs;
  gateOpenMarginDb = gateOpenMarginDb === VOID ? 12.0 : gateOpenMarginDb;
  gateCloseMarginDb = gateCloseMarginDb === VOID ? 6.0 : gateCloseMarginDb;
  gateCloseHoldMs = gateCloseHoldMs === VOID ? 60.0 : gateCloseHoldMs;
  noiseFloorPercentile = noiseFloorPercentile === VOID ? 10.0 : noiseFloorPercentile;
  noiseFloorWindowMs = noiseFloorWindowMs === VOID ? 3000.0 : noiseFloorWindowMs;
  calibrationMs = calibrationMs === VOID ? 500.0 : calibrationMs;
  releaseDropDb = releaseDropDb === VOID ? 15.0 : releaseDropDb;
  legatoEnabled = legatoEnabled === VOID ? true : legatoEnabled;
  legatoConfirmMs = legatoConfirmMs === VOID ? 80.0 : legatoConfirmMs;
  legatoIgnoredJumpSemitones = legatoIgnoredJumpSemitones === VOID ? setOf([12, 19, 24]) : legatoIgnoredJumpSemitones;
  steadySpreadCents = steadySpreadCents === VOID ? null : steadySpreadCents;
  octaveFixMs = octaveFixMs === VOID ? 0.0 : octaveFixMs;
  octaveFixFrames = octaveFixFrames === VOID ? 3 : octaveFixFrames;
  tunerMinConfidence = tunerMinConfidence === VOID ? 0.7 : tunerMinConfidence;
  tunerLevelMarginDb = tunerLevelMarginDb === VOID ? 12.0 : tunerLevelMarginDb;
  tunerMedianFrames = tunerMedianFrames === VOID ? 9 : tunerMedianFrames;
  tunerInTuneCents = tunerInTuneCents === VOID ? 3.0 : tunerInTuneCents;
  tunerOutOfTuneCents = tunerOutOfTuneCents === VOID ? 5.0 : tunerOutOfTuneCents;
  tunerHoldMs = tunerHoldMs === VOID ? 1500.0 : tunerHoldMs;
  this.s7_1 = sampleRate;
  this.t7_1 = hopMs;
  this.u7_1 = inputHighPassHz;
  this.v7_1 = inputLowPassHz;
  this.w7_1 = clickLowPassHz;
  this.x7_1 = clickLowPassOrder;
  this.y7_1 = yinWindow;
  this.z7_1 = yinThreshold;
  this.a8_1 = minFrequencyHz;
  this.b8_1 = maxFrequencyHz;
  this.c8_1 = fluxWindow;
  this.d8_1 = fluxMinHz;
  this.e8_1 = fluxMaxHz;
  this.f8_1 = fluxLambda;
  this.g8_1 = fluxW1;
  this.h8_1 = fluxW3;
  this.i8_1 = fluxDelta;
  this.j8_1 = repluckRiseDb;
  this.k8_1 = minIoiMs;
  this.l8_1 = pitchedMinConfidence;
  this.m8_1 = attackSkipMs;
  this.n8_1 = confirmFrames;
  this.o8_1 = confirmSpreadCents;
  this.p8_1 = pendingTimeoutMs;
  this.q8_1 = gateOpenMarginDb;
  this.r8_1 = gateCloseMarginDb;
  this.s8_1 = gateCloseHoldMs;
  this.t8_1 = noiseFloorPercentile;
  this.u8_1 = noiseFloorWindowMs;
  this.v8_1 = calibrationMs;
  this.w8_1 = releaseDropDb;
  this.x8_1 = legatoEnabled;
  this.y8_1 = legatoConfirmMs;
  this.z8_1 = legatoIgnoredJumpSemitones;
  this.a9_1 = steadySpreadCents;
  this.b9_1 = octaveFixMs;
  this.c9_1 = octaveFixFrames;
  this.d9_1 = tunerMinConfidence;
  this.e9_1 = tunerLevelMarginDb;
  this.f9_1 = tunerMedianFrames;
  this.g9_1 = tunerInTuneCents;
  this.h9_1 = tunerOutOfTuneCents;
  this.i9_1 = tunerHoldMs;
  // Inline function 'kotlin.require' call
  if (!(this.s7_1 > 0)) {
    var message = 'sampleRate must be positive, was ' + this.s7_1;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  // Inline function 'kotlin.require' call
  if (!(this.t7_1 > 0.0)) {
    var message_0 = 'hopMs must be positive, was ' + this.t7_1;
    throw IllegalArgumentException_init_$Create$(toString(message_0));
  }
  // Inline function 'kotlin.require' call
  if (!(this.a8_1 > 0.0 && this.a8_1 < this.b8_1)) {
    var message_1 = 'frequency range must satisfy 0 < min < max, was ' + this.a8_1 + '..' + this.b8_1 + ' Hz';
    throw IllegalArgumentException_init_$Create$(toString(message_1));
  }
  // Inline function 'kotlin.require' call
  if (!(this.u7_1 > 0.0 && this.u7_1 < this.v7_1 && this.v7_1 < this.s7_1 / 2.0)) {
    var message_2 = 'input band must satisfy 0 < high-pass < low-pass < ' + this.s7_1 / 2.0 + ' Hz, was ' + this.u7_1 + '..' + this.v7_1 + ' Hz';
    throw IllegalArgumentException_init_$Create$(toString(message_2));
  }
  // Inline function 'kotlin.require' call
  if (!(this.z7_1 > 0.0 && this.z7_1 < 1.0)) {
    var message_3 = 'yinThreshold must be in (0, 1), was ' + this.z7_1;
    throw IllegalArgumentException_init_$Create$(toString(message_3));
  }
  var longestLag = numberToInt(this.s7_1 / this.a8_1) + 2 | 0;
  // Inline function 'kotlin.require' call
  if (!(((this.y7_1 / 2 | 0) + longestLag | 0) <= this.y7_1)) {
    var message_4 = 'yinWindow ' + this.y7_1 + ' is too short for ' + this.a8_1 + ' Hz at ' + this.s7_1 + ' Hz: needs window/2 + ' + longestLag + ' samples';
    throw IllegalArgumentException_init_$Create$(toString(message_4));
  }
  // Inline function 'kotlin.require' call
  if (!(this.g9_1 < this.h9_1)) {
    var message_5 = 'tunerInTuneCents (' + this.g9_1 + ') must be below tunerOutOfTuneCents (' + this.h9_1 + ')';
    throw IllegalArgumentException_init_$Create$(toString(message_5));
  }
}
protoOf(PipelineConfig).j9 = function () {
  return roundToInt(this.s7_1 * this.t7_1 / 1000.0);
};
protoOf(PipelineConfig).ea = function (ms) {
  return roundToInt(ms / this.t7_1);
};
protoOf(PipelineConfig).toString = function () {
  return 'PipelineConfig(sampleRate=' + this.s7_1 + ', hopMs=' + this.t7_1 + ', inputHighPassHz=' + this.u7_1 + ', inputLowPassHz=' + this.v7_1 + ', clickLowPassHz=' + this.w7_1 + ', clickLowPassOrder=' + this.x7_1 + ', yinWindow=' + this.y7_1 + ', yinThreshold=' + this.z7_1 + ', minFrequencyHz=' + this.a8_1 + ', maxFrequencyHz=' + this.b8_1 + ', fluxWindow=' + this.c8_1 + ', fluxMinHz=' + this.d8_1 + ', fluxMaxHz=' + this.e8_1 + ', fluxLambda=' + this.f8_1 + ', fluxW1=' + this.g8_1 + ', fluxW3=' + this.h8_1 + ', fluxDelta=' + this.i8_1 + ', repluckRiseDb=' + this.j8_1 + ', minIoiMs=' + this.k8_1 + ', pitchedMinConfidence=' + this.l8_1 + ', attackSkipMs=' + this.m8_1 + ', confirmFrames=' + this.n8_1 + ', confirmSpreadCents=' + this.o8_1 + ', pendingTimeoutMs=' + this.p8_1 + ', gateOpenMarginDb=' + this.q8_1 + ', gateCloseMarginDb=' + this.r8_1 + ', gateCloseHoldMs=' + this.s8_1 + ', noiseFloorPercentile=' + this.t8_1 + ', noiseFloorWindowMs=' + this.u8_1 + ', calibrationMs=' + this.v8_1 + ', releaseDropDb=' + this.w8_1 + ', legatoEnabled=' + this.x8_1 + ', legatoConfirmMs=' + this.y8_1 + ', legatoIgnoredJumpSemitones=' + toString(this.z8_1) + ', steadySpreadCents=' + this.a9_1 + ', octaveFixMs=' + this.b9_1 + ', octaveFixFrames=' + this.c9_1 + ', tunerMinConfidence=' + this.d9_1 + ', tunerLevelMarginDb=' + this.e9_1 + ', tunerMedianFrames=' + this.f9_1 + ', tunerInTuneCents=' + this.g9_1 + ', tunerOutOfTuneCents=' + this.h9_1 + ', tunerHoldMs=' + this.i9_1 + ')';
};
protoOf(PipelineConfig).hashCode = function () {
  var result = this.s7_1;
  result = imul(result, 31) + getNumberHashCode(this.t7_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.u7_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.v7_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.w7_1) | 0;
  result = imul(result, 31) + this.x7_1 | 0;
  result = imul(result, 31) + this.y7_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.z7_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.a8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.b8_1) | 0;
  result = imul(result, 31) + this.c8_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.d8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.e8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.f8_1) | 0;
  result = imul(result, 31) + this.g8_1 | 0;
  result = imul(result, 31) + this.h8_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.i8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.j8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.k8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.l8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.m8_1) | 0;
  result = imul(result, 31) + this.n8_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.o8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.p8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.q8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.r8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.s8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.t8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.u8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.v8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.w8_1) | 0;
  result = imul(result, 31) + getBooleanHashCode(this.x8_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.y8_1) | 0;
  result = imul(result, 31) + hashCode(this.z8_1) | 0;
  result = imul(result, 31) + (this.a9_1 == null ? 0 : getNumberHashCode(this.a9_1)) | 0;
  result = imul(result, 31) + getNumberHashCode(this.b9_1) | 0;
  result = imul(result, 31) + this.c9_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.d9_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.e9_1) | 0;
  result = imul(result, 31) + this.f9_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.g9_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.h9_1) | 0;
  result = imul(result, 31) + getNumberHashCode(this.i9_1) | 0;
  return result;
};
protoOf(PipelineConfig).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PipelineConfig))
    return false;
  if (!(this.s7_1 === other.s7_1))
    return false;
  if (!equals(this.t7_1, other.t7_1))
    return false;
  if (!equals(this.u7_1, other.u7_1))
    return false;
  if (!equals(this.v7_1, other.v7_1))
    return false;
  if (!equals(this.w7_1, other.w7_1))
    return false;
  if (!(this.x7_1 === other.x7_1))
    return false;
  if (!(this.y7_1 === other.y7_1))
    return false;
  if (!equals(this.z7_1, other.z7_1))
    return false;
  if (!equals(this.a8_1, other.a8_1))
    return false;
  if (!equals(this.b8_1, other.b8_1))
    return false;
  if (!(this.c8_1 === other.c8_1))
    return false;
  if (!equals(this.d8_1, other.d8_1))
    return false;
  if (!equals(this.e8_1, other.e8_1))
    return false;
  if (!equals(this.f8_1, other.f8_1))
    return false;
  if (!(this.g8_1 === other.g8_1))
    return false;
  if (!(this.h8_1 === other.h8_1))
    return false;
  if (!equals(this.i8_1, other.i8_1))
    return false;
  if (!equals(this.j8_1, other.j8_1))
    return false;
  if (!equals(this.k8_1, other.k8_1))
    return false;
  if (!equals(this.l8_1, other.l8_1))
    return false;
  if (!equals(this.m8_1, other.m8_1))
    return false;
  if (!(this.n8_1 === other.n8_1))
    return false;
  if (!equals(this.o8_1, other.o8_1))
    return false;
  if (!equals(this.p8_1, other.p8_1))
    return false;
  if (!equals(this.q8_1, other.q8_1))
    return false;
  if (!equals(this.r8_1, other.r8_1))
    return false;
  if (!equals(this.s8_1, other.s8_1))
    return false;
  if (!equals(this.t8_1, other.t8_1))
    return false;
  if (!equals(this.u8_1, other.u8_1))
    return false;
  if (!equals(this.v8_1, other.v8_1))
    return false;
  if (!equals(this.w8_1, other.w8_1))
    return false;
  if (!(this.x8_1 === other.x8_1))
    return false;
  if (!equals(this.y8_1, other.y8_1))
    return false;
  if (!equals(this.z8_1, other.z8_1))
    return false;
  if (!equals(this.a9_1, other.a9_1))
    return false;
  if (!equals(this.b9_1, other.b9_1))
    return false;
  if (!(this.c9_1 === other.c9_1))
    return false;
  if (!equals(this.d9_1, other.d9_1))
    return false;
  if (!equals(this.e9_1, other.e9_1))
    return false;
  if (!(this.f9_1 === other.f9_1))
    return false;
  if (!equals(this.g9_1, other.g9_1))
    return false;
  if (!equals(this.h9_1, other.h9_1))
    return false;
  if (!equals(this.i9_1, other.i9_1))
    return false;
  return true;
};
var properties_initialized_PipelineConfig_kt_tax20q;
function _init_properties_PipelineConfig_kt__svuuc() {
  if (!properties_initialized_PipelineConfig_kt_tax20q) {
    properties_initialized_PipelineConfig_kt_tax20q = true;
    WEB_CONFIG = new PipelineConfig(VOID, VOID, VOID, VOID, VOID, 10, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 15.0, 200.0);
  }
}
function NoteEvent(pitch, cents, onsetHop, confidence, replacesLast) {
  replacesLast = replacesLast === VOID ? false : replacesLast;
  this.ra_1 = pitch;
  this.sa_1 = cents;
  this.ta_1 = onsetHop;
  this.ua_1 = confidence;
  this.va_1 = replacesLast;
}
protoOf(NoteEvent).wa = function (pitch, cents, onsetHop, confidence, replacesLast) {
  return new NoteEvent(pitch, cents, onsetHop, confidence, replacesLast);
};
protoOf(NoteEvent).xa = function (pitch, cents, onsetHop, confidence, replacesLast, $super) {
  pitch = pitch === VOID ? this.ra_1 : pitch;
  cents = cents === VOID ? this.sa_1 : cents;
  onsetHop = onsetHop === VOID ? this.ta_1 : onsetHop;
  confidence = confidence === VOID ? this.ua_1 : confidence;
  replacesLast = replacesLast === VOID ? this.va_1 : replacesLast;
  return $super === VOID ? this.wa(pitch, cents, onsetHop, confidence, replacesLast) : $super.wa.call(this, new Pitch(pitch), cents, onsetHop, confidence, replacesLast);
};
protoOf(NoteEvent).toString = function () {
  return 'NoteEvent(pitch=' + Pitch__toString_impl_h9tl9d(this.ra_1) + ', cents=' + this.sa_1 + ', onsetHop=' + this.ta_1 + ', confidence=' + this.ua_1 + ', replacesLast=' + this.va_1 + ')';
};
protoOf(NoteEvent).hashCode = function () {
  var result = Pitch__hashCode_impl_4hcbji(this.ra_1);
  result = imul(result, 31) + getNumberHashCode(this.sa_1) | 0;
  result = imul(result, 31) + this.ta_1 | 0;
  result = imul(result, 31) + getNumberHashCode(this.ua_1) | 0;
  result = imul(result, 31) + getBooleanHashCode(this.va_1) | 0;
  return result;
};
protoOf(NoteEvent).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof NoteEvent))
    return false;
  if (!(this.ra_1 === other.ra_1))
    return false;
  if (!equals(this.sa_1, other.sa_1))
    return false;
  if (!(this.ta_1 === other.ta_1))
    return false;
  if (!equals(this.ua_1, other.ua_1))
    return false;
  if (!(this.va_1 === other.va_1))
    return false;
  return true;
};
function Idle() {
}
protoOf(Idle).toString = function () {
  return 'Idle';
};
protoOf(Idle).hashCode = function () {
  return 95684200;
};
protoOf(Idle).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Idle))
    return false;
  return true;
};
var Idle_instance;
function Idle_getInstance() {
  return Idle_instance;
}
function Tail() {
}
protoOf(Tail).toString = function () {
  return 'Tail';
};
protoOf(Tail).hashCode = function () {
  return 96008932;
};
protoOf(Tail).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Tail))
    return false;
  return true;
};
var Tail_instance;
function Tail_getInstance() {
  return Tail_instance;
}
function Pending(onsetHop, peakDb) {
  this.ya_1 = onsetHop;
  this.za_1 = peakDb;
  this.ab_1 = ArrayList_init_$Create$_0();
  this.bb_1 = false;
}
function Held(pitch, peakDb, onsetHop, emittedHop) {
  this.cb_1 = pitch;
  this.db_1 = peakDb;
  this.eb_1 = onsetHop;
  this.fb_1 = emittedHop;
  this.gb_1 = ArrayList_init_$Create$_0();
  this.hb_1 = null;
}
function LegatoCandidate(midi, startHop) {
  this.ib_1 = midi;
  this.jb_1 = startHop;
  this.kb_1 = ArrayList_init_$Create$_0();
}
function updateGate($this, frame) {
  var tmp0_elvis_lhs = $this.vb_1.ia_1;
  var floor = tmp0_elvis_lhs == null ? frame.e7_1 : tmp0_elvis_lhs;
  if (!$this.xb_1) {
    if (frame.e7_1 >= floor + $this.lb_1.q8_1) {
      $this.xb_1 = true;
      $this.yb_1 = 0;
    }
    return Unit_instance;
  }
  if (frame.e7_1 < floor + $this.lb_1.r8_1) {
    $this.yb_1 = $this.yb_1 + 1 | 0;
  } else {
    $this.yb_1 = 0;
  }
  if ($this.yb_1 >= $this.nb_1)
    $this.xb_1 = false;
}
function findOnset($this, frame, justOpened) {
  var hop = frame.d7_1;
  if (justOpened && ioiAllows($this, hop))
    return hop;
  var queued = $this.ac_1;
  if (!(queued == null) && hop >= (queued + 2 | 0)) {
    $this.ac_1 = null;
    var before = frameAt($this, queued - 1 | 0).e7_1;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = numberRangeToNumber(queued, queued + 2 | 0).g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var it = iterator.i();
    var maxValue = frameAt($this, it).e7_1;
    while (iterator.h()) {
      var it_0 = iterator.i();
      var v = frameAt($this, it_0).e7_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    var after = maxValue;
    if (after - before >= $this.lb_1.j8_1 && ioiAllows($this, queued))
      return queued;
  }
  if (!isFluxPeak($this, frame) || !ioiAllows($this, hop))
    return null;
  var current = $this.wb_1;
  var tmp;
  var tmp_0;
  if (current instanceof Held) {
    tmp_0 = true;
  } else {
    tmp_0 = equals(current, Tail_instance);
  }
  if (tmp_0) {
    tmp = true;
  } else {
    var tmp_1;
    if (current instanceof Pending) {
      tmp_1 = current.bb_1;
    } else {
      tmp_1 = false;
    }
    tmp = tmp_1;
  }
  var sounding = tmp;
  if (!sounding)
    return hop;
  if ($this.ac_1 == null && hop >= 1)
    $this.ac_1 = hop;
  return null;
}
function ioiAllows($this, hop) {
  return (hop - $this.zb_1 | 0) > $this.ob_1;
}
function isFluxPeak($this, frame) {
  var hop = frame.d7_1;
  if (hop < $this.lb_1.h8_1 || $this.tb_1.m4_1 < ($this.lb_1.h8_1 + 1 | 0))
    return false;
  var inductionVariable = hop - $this.lb_1.g8_1 | 0;
  if (inductionVariable < hop)
    do {
      var h = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (frameAt($this, h).f7_1 > frame.f7_1)
        return false;
    }
     while (inductionVariable < hop);
  var sum = 0.0;
  var inductionVariable_0 = hop - $this.lb_1.h8_1 | 0;
  if (inductionVariable_0 <= hop)
    do {
      var h_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      sum = sum + frameAt($this, h_0).f7_1;
    }
     while (!(h_0 === hop));
  return frame.f7_1 >= sum / ($this.lb_1.h8_1 + 1 | 0) + $this.lb_1.i8_1;
}
function processPending($this, pending, frame) {
  var tmp = pending;
  var tmp0 = pending.za_1;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = frame.e7_1;
  tmp.za_1 = Math.max(tmp0, b);
  var sinceOnset = frame.d7_1 - pending.ya_1 | 0;
  if (sinceOnset < $this.pb_1)
    return null;
  if (isPitched($this, frame)) {
    // Inline function 'kotlin.collections.plusAssign' call
    pending.ab_1.e(frame);
  }
  if (pending.ab_1.j() >= $this.lb_1.n8_1) {
    var window_0 = takeLast(pending.ab_1, $this.lb_1.n8_1);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(window_0, 10));
    var _iterator__ex2g4s = window_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$4 = fractionalMidi($this, item);
      destination.e(tmp$ret$4);
    }
    var midis = destination;
    var spreadCents = (max(midis) - min(midis)) * 100.0;
    if (spreadCents <= $this.lb_1.o8_1)
      pending.bb_1 = true;
    var tmp0_elvis_lhs = $this.lb_1.a9_1;
    if (spreadCents <= (tmp0_elvis_lhs == null ? $this.lb_1.o8_1 : tmp0_elvis_lhs)) {
      return emit($this, sorted(midis).m(midis.j() / 2 | 0), window_0, pending.ya_1, pending.za_1);
    }
  }
  if (sinceOnset > $this.qb_1)
    $this.wb_1 = Tail_instance;
  return null;
}
function processHeld($this, held, frame) {
  var tmp = held;
  var tmp0 = held.db_1;
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = frame.e7_1;
  tmp.db_1 = Math.max(tmp0, b);
  if (frame.e7_1 < held.db_1 - $this.lb_1.w8_1) {
    $this.wb_1 = Tail_instance;
    return null;
  }
  var tmp0_safe_receiver = fixOctave($this, held, frame);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  if (!$this.lb_1.x8_1 || !isPitched($this, frame)) {
    held.hb_1 = null;
    return null;
  }
  var midi = fractionalMidi($this, frame);
  var nearest = roundToInt(midi);
  var jump = abs(nearest - _Pitch___get_midi__impl__3f0xy9(held.cb_1) | 0);
  if (jump === 0 || $this.lb_1.z8_1.t(jump)) {
    held.hb_1 = null;
    return null;
  }
  var candidate = held.hb_1;
  if (candidate == null || !(candidate.ib_1 === nearest)) {
    var tmp_0 = held;
    // Inline function 'kotlin.also' call
    var this_0 = new LegatoCandidate(nearest, frame.d7_1);
    // Inline function 'kotlin.collections.plusAssign' call
    this_0.kb_1.e(frame);
    tmp_0.hb_1 = this_0;
    return null;
  }
  // Inline function 'kotlin.collections.plusAssign' call
  candidate.kb_1.e(frame);
  if ((frame.d7_1 - candidate.jb_1 | 0) < $this.sb_1)
    return null;
  return emit($this, midi, candidate.kb_1, candidate.jb_1, held.db_1);
}
function fixOctave($this, held, frame) {
  if ((frame.d7_1 - held.fb_1 | 0) > $this.rb_1 || !isPitched($this, frame))
    return null;
  var midi = fractionalMidi($this, frame);
  if (!$this.lb_1.z8_1.t(_Pitch___get_midi__impl__3f0xy9(held.cb_1) - roundToInt(midi) | 0))
    return null;
  // Inline function 'kotlin.collections.plusAssign' call
  held.gb_1.e(frame);
  var tmp;
  if (held.gb_1.j() < $this.lb_1.c9_1) {
    tmp = true;
  } else {
    var tmp0 = held.gb_1;
    var tmp$ret$1;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.n();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$1 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!(roundToInt(fractionalMidi($this, element)) === roundToInt(midi))) {
          tmp$ret$1 = true;
          break $l$block_0;
        }
      }
      tmp$ret$1 = false;
    }
    tmp = tmp$ret$1;
  }
  if (tmp)
    return null;
  return emit($this, midi, held.gb_1, held.eb_1, held.db_1).xa(VOID, VOID, VOID, VOID, true);
}
function emit($this, midi, confirming, onsetHop, peakDb) {
  var pitch = _Pitch___init__impl__oe7ws9(roundToInt(midi));
  $this.wb_1 = new Held(pitch, peakDb, onsetHop, $this.tb_1.q4().d7_1);
  var tmp = (midi - _Pitch___get_midi__impl__3f0xy9(pitch)) * 100.0;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$(collectionSizeOrDefault(confirming, 10));
  var _iterator__ex2g4s = confirming.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item.g7_1.qa_1;
    destination.e(tmp$ret$2);
  }
  return new NoteEvent(pitch, tmp, onsetHop, average(destination));
}
function isPitched($this, frame) {
  return !(frame.g7_1.pa_1 == null) && frame.g7_1.qa_1 >= $this.lb_1.l8_1;
}
function frameAt($this, hop) {
  var index = ((hop - $this.tb_1.q4().d7_1 | 0) + $this.tb_1.m4_1 | 0) - 1 | 0;
  // Inline function 'kotlin.require' call
  if (!(0 <= index ? index <= ($this.tb_1.j() - 1 | 0) : false)) {
    var message = 'hop ' + hop + ' is outside the kept frames ' + $this.tb_1.p4().d7_1 + '..' + $this.tb_1.q4().d7_1;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  return $this.tb_1.m(index);
}
function fractionalMidi($this, frame) {
  var tmp0 = frame.g7_1.pa_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.requireNotNull' call
    if (tmp0 == null) {
      var message = 'hop ' + frame.d7_1 + ' has no f0';
      throw IllegalArgumentException_init_$Create$(toString(message));
    } else {
      tmp$ret$0 = tmp0;
      break $l$block;
    }
  }
  var f0Hz = tmp$ret$0;
  // Inline function 'kotlin.math.log2' call
  var x = f0Hz / 440.0;
  return 69.0 + 12.0 * log2(x);
}
function Companion_1() {
  this.cc_1 = 2;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  return Companion_instance_1;
}
function Segmenter(config) {
  this.lb_1 = config;
  this.mb_1 = this.lb_1.ea(this.lb_1.v8_1);
  this.nb_1 = this.lb_1.ea(this.lb_1.s8_1);
  this.ob_1 = this.lb_1.ea(this.lb_1.k8_1);
  this.pb_1 = this.lb_1.ea(this.lb_1.m8_1);
  this.qb_1 = this.lb_1.ea(this.lb_1.p8_1);
  this.rb_1 = this.lb_1.ea(this.lb_1.b9_1);
  this.sb_1 = this.lb_1.ea(this.lb_1.y8_1);
  this.tb_1 = ArrayDeque_init_$Create$();
  var tmp = this;
  // Inline function 'kotlin.comparisons.maxOf' call
  var a = this.lb_1.h8_1 + 1 | 0;
  tmp.ub_1 = Math.max(a, 4);
  this.vb_1 = NoiseFloor_init_$Create$(this.lb_1);
  this.wb_1 = Idle_instance;
  this.xb_1 = false;
  this.yb_1 = 0;
  this.zb_1 = -1073741824;
  this.ac_1 = null;
  this.bc_1 = false;
}
protoOf(Segmenter).dc = function () {
  return this.vb_1.ia_1;
};
protoOf(Segmenter).ec = function (frame) {
  this.tb_1.s4(frame);
  if (this.tb_1.m4_1 > this.ub_1) {
    this.tb_1.t4();
  }
  if (equals(this.wb_1, Idle_instance))
    this.vb_1 = this.vb_1.ja(frame.e7_1);
  if (frame.d7_1 < this.mb_1)
    return null;
  this.bc_1 = true;
  var wasOpen = this.xb_1;
  updateGate(this, frame);
  if (!this.xb_1) {
    this.wb_1 = Idle_instance;
    this.ac_1 = null;
    return null;
  }
  var onsetHop = findOnset(this, frame, !wasOpen);
  if (!(onsetHop == null)) {
    this.zb_1 = onsetHop;
    this.wb_1 = new Pending(onsetHop, frameAt(this, onsetHop).e7_1);
  }
  var current = this.wb_1;
  var tmp;
  if (current instanceof Pending) {
    tmp = processPending(this, current, frame);
  } else {
    if (current instanceof Held) {
      tmp = processHeld(this, current, frame);
    } else {
      if (equals(current, Idle_instance) || equals(current, Tail_instance)) {
        tmp = null;
      } else {
        noWhenBranchMatchedException();
      }
    }
  }
  return tmp;
};
function PitchEstimate(f0Hz, confidence) {
  this.pa_1 = f0Hz;
  this.qa_1 = confidence;
}
protoOf(PitchEstimate).toString = function () {
  return 'PitchEstimate(f0Hz=' + this.pa_1 + ', confidence=' + this.qa_1 + ')';
};
protoOf(PitchEstimate).hashCode = function () {
  var result = this.pa_1 == null ? 0 : getNumberHashCode(this.pa_1);
  result = imul(result, 31) + getNumberHashCode(this.qa_1) | 0;
  return result;
};
protoOf(PitchEstimate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PitchEstimate))
    return false;
  if (!equals(this.pa_1, other.pa_1))
    return false;
  if (!equals(this.qa_1, other.qa_1))
    return false;
  return true;
};
function computeDifference($this, x) {
  var inductionVariable = 0;
  var last = $this.aa_1 + 1 | 0;
  if (inductionVariable <= last)
    do {
      var tau = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var sum = 0.0;
      var inductionVariable_0 = 0;
      var last_0 = $this.y9_1;
      if (inductionVariable_0 < last_0)
        do {
          var j = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var delta = x[j] - x[j + tau | 0];
          sum = sum + delta * delta;
        }
         while (inductionVariable_0 < last_0);
      $this.ba_1[tau] = sum;
    }
     while (!(tau === last));
}
function computeCumulativeMeanNormalized($this) {
  $this.ca_1[0] = 1.0;
  var running = 0.0;
  var inductionVariable = 1;
  var last = $this.aa_1 + 1 | 0;
  if (inductionVariable <= last)
    do {
      var tau = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      running = running + $this.ba_1[tau];
      $this.ca_1[tau] = running === 0.0 ? 1.0 : $this.ba_1[tau] * tau / running;
    }
     while (!(tau === last));
}
function pickLag($this) {
  var tau = $this.z9_1;
  while (tau <= $this.aa_1 && $this.ca_1[tau] >= $this.w9_1.z7_1) {
    tau = tau + 1 | 0;
  }
  if (tau <= $this.aa_1) {
    var best = tau;
    while (tau <= $this.aa_1 && $this.ca_1[tau] < $this.w9_1.z7_1) {
      if ($this.ca_1[tau] < $this.ca_1[best])
        best = tau;
      tau = tau + 1 | 0;
    }
    return best;
  }
  var best_0 = $this.z9_1;
  var inductionVariable = $this.z9_1;
  var last = $this.aa_1;
  if (inductionVariable <= last)
    do {
      var t = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if ($this.ca_1[t] < $this.ca_1[best_0])
        best_0 = t;
    }
     while (!(t === last));
  return $this.ca_1[best_0] >= 1.0 ? null : best_0;
}
function parabolicLag($this, lag) {
  if (lag <= 1)
    return lag;
  var left = $this.ca_1[lag - 1 | 0];
  var center = $this.ca_1[lag];
  var right = $this.ca_1[lag + 1 | 0];
  var denominator = left - 2 * center + right;
  if (denominator === 0.0)
    return lag;
  return lag + 0.5 * (left - right) / denominator;
}
function YinDetector(config) {
  this.w9_1 = config;
  this.x9_1 = this.w9_1.y7_1;
  this.y9_1 = this.x9_1 / 2 | 0;
  this.z9_1 = coerceAtLeast(numberToInt(this.w9_1.s7_1 / this.w9_1.b8_1), 2);
  this.aa_1 = numberToInt(this.w9_1.s7_1 / this.w9_1.a8_1) + 1 | 0;
  this.ba_1 = new Float64Array(this.aa_1 + 2 | 0);
  this.ca_1 = new Float64Array(this.aa_1 + 2 | 0);
}
protoOf(YinDetector).da = function (samples) {
  // Inline function 'kotlin.require' call
  if (!(samples.length === this.x9_1)) {
    var message = 'YIN expects a window of ' + this.x9_1 + ' samples, got ' + samples.length;
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  computeDifference(this, samples);
  computeCumulativeMeanNormalized(this);
  var tmp0_elvis_lhs = pickLag(this);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return new PitchEstimate(null, 0.0);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var lag = tmp;
  var confidence = coerceIn_0(1.0 - this.ca_1[lag], 0.0, 1.0);
  var f0Hz = this.w9_1.s7_1 / parabolicLag(this, lag);
  var inRange = f0Hz >= this.w9_1.a8_1 && f0Hz <= this.w9_1.b8_1;
  return new PitchEstimate(inRange ? f0Hz : null, confidence);
};
function _Pitch___init__impl__oe7ws9(midi) {
  var containsArg = _Pitch___get_midi__impl__3f0xy9(midi);
  // Inline function 'kotlin.require' call
  if (!(0 <= containsArg ? containsArg <= 127 : false)) {
    var message = 'Pitch midi must be in 0..127, was ' + _Pitch___get_midi__impl__3f0xy9(midi);
    throw IllegalArgumentException_init_$Create$(toString(message));
  }
  return midi;
}
function _Pitch___get_midi__impl__3f0xy9($this) {
  return $this;
}
function Pitch__compareTo_impl_btgz8z($this, other) {
  return compareTo(_Pitch___get_midi__impl__3f0xy9($this), _Pitch___get_midi__impl__3f0xy9(other));
}
function Pitch__compareTo_impl_btgz8z_0($this, other) {
  return Pitch__compareTo_impl_btgz8z($this.fc_1, other instanceof Pitch ? other.fc_1 : THROW_CCE());
}
function Companion_2() {
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Pitch__toString_impl_h9tl9d($this) {
  return 'Pitch(midi=' + $this + ')';
}
function Pitch__hashCode_impl_4hcbji($this) {
  return $this;
}
function Pitch__equals_impl_ri917y($this, other) {
  if (!(other instanceof Pitch))
    return false;
  if (!($this === other.fc_1))
    return false;
  return true;
}
function Pitch(midi) {
  this.fc_1 = midi;
}
protoOf(Pitch).gc = function (other) {
  return Pitch__compareTo_impl_btgz8z(this.fc_1, other);
};
protoOf(Pitch).a = function (other) {
  return Pitch__compareTo_impl_btgz8z_0(this, other);
};
protoOf(Pitch).toString = function () {
  return Pitch__toString_impl_h9tl9d(this.fc_1);
};
protoOf(Pitch).hashCode = function () {
  return Pitch__hashCode_impl_4hcbji(this.fc_1);
};
protoOf(Pitch).equals = function (other) {
  return Pitch__equals_impl_ri917y(this.fc_1, other);
};
function get_FREQUENZA() {
  _init_properties_Esporta_kt__dht7fk();
  return FREQUENZA;
}
var FREQUENZA;
function get_BLOCCO() {
  _init_properties_Esporta_kt__dht7fk();
  return BLOCCO;
}
var BLOCCO;
function get_finder() {
  _init_properties_Esporta_kt__dht7fk();
  return finder;
}
var finder;
function Ascolto() {
  this.hc_1 = new FeatureExtractor(get_WEB_CONFIG());
  this.ic_1 = new Segmenter(get_WEB_CONFIG());
  this.jc_1 = new HeldNote(get_WEB_CONFIG());
  this.livello = 0.0;
  this.rumore = 0.0;
  this.altezza = NaN;
  this.tenuta = NaN;
  this.nota = 0;
  this.attacco = 0;
  this.sicurezza = 0.0;
  this.corregge = false;
}
protoOf(Ascolto).kc = function () {
  return this.livello;
};
protoOf(Ascolto).lc = function () {
  return this.rumore;
};
protoOf(Ascolto).mc = function () {
  return this.altezza;
};
protoOf(Ascolto).nc = function () {
  return this.tenuta;
};
protoOf(Ascolto).oc = function () {
  return this.nota;
};
protoOf(Ascolto).pc = function () {
  return this.attacco;
};
protoOf(Ascolto).qc = function () {
  return this.sicurezza;
};
protoOf(Ascolto).rc = function () {
  return this.corregge;
};
protoOf(Ascolto).senti = function (blocco) {
  var frame = this.hc_1.k9(blocco);
  var event = this.ic_1.ec(frame);
  this.livello = frame.e7_1;
  var tmp = this;
  var tmp0_elvis_lhs = this.ic_1.dc();
  tmp.rumore = tmp0_elvis_lhs == null ? frame.e7_1 : tmp0_elvis_lhs;
  var loud = this.ic_1.bc_1 && this.livello >= this.rumore + get_WEB_CONFIG().e9_1;
  var hz = frame.g7_1.pa_1;
  var tmp_0 = this;
  var tmp_1;
  if (!(hz == null) && loud && frame.g7_1.qa_1 >= get_WEB_CONFIG().d9_1) {
    // Inline function 'kotlin.math.log2' call
    var x = hz / 440.0;
    tmp_1 = 69 + 12 * log2(x);
  } else {
    tmp_1 = NaN;
  }
  tmp_0.altezza = tmp_1;
  var tmp_2 = this;
  var tmp1_elvis_lhs = this.jc_1.oa(frame, loud);
  tmp_2.tenuta = tmp1_elvis_lhs == null ? NaN : tmp1_elvis_lhs;
  if (event == null)
    return false;
  this.nota = _Pitch___get_midi__impl__3f0xy9(event.ra_1);
  this.attacco = event.ta_1;
  this.sicurezza = event.ua_1;
  this.corregge = event.va_1;
  return true;
};
function clic() {
  _init_properties_Esporta_kt__dht7fk();
  return Click_instance.o6(get_WEB_CONFIG().s7_1);
}
function cercaClic(audio) {
  _init_properties_Esporta_kt__dht7fk();
  var tmp0_safe_receiver = get_finder().z6(audio);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q6_1;
  return tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
}
function confronta(attese, sentite) {
  _init_properties_Esporta_kt__dht7fk();
  // Inline function 'kotlin.collections.map' call
  var this_0 = align(toList_0(attese), toList_0(sentite));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp0_elvis_lhs = item.a7_1;
    var tmp = tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
    var tmp1_elvis_lhs = item.b7_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [tmp, tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs, item.c7_1.y_1];
    destination.e(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  return copyToArray(destination);
}
function avanzamento(attese, sentite) {
  _init_properties_Esporta_kt__dht7fk();
  return progress(toList_0(attese), toList_0(sentite));
}
function battiti(battiti, attacchi, distanza) {
  _init_properties_Esporta_kt__dht7fk();
  // Inline function 'kotlin.collections.map' call
  var this_0 = assignToBeats(toList_1(battiti), toList_1(attacchi), distanza);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item == null ? -1 : item;
    destination.e(tmp$ret$2);
  }
  return toIntArray(destination);
}
var properties_initialized_Esporta_kt_4zrcua;
function _init_properties_Esporta_kt__dht7fk() {
  if (!properties_initialized_Esporta_kt_4zrcua) {
    properties_initialized_Esporta_kt_4zrcua = true;
    FREQUENZA = get_WEB_CONFIG().s7_1;
    BLOCCO = get_WEB_CONFIG().j9();
    finder = new ClickFinder(get_WEB_CONFIG().s7_1);
  }
}
//region block: init
Click_instance = new Click();
Companion_instance = new Companion();
Companion_instance_0 = new Companion_0();
Idle_instance = new Idle();
Tail_instance = new Tail();
Companion_instance_1 = new Companion_1();
Companion_instance_2 = new Companion_2();
//endregion
//region block: exports
var FREQUENZA_0 = {get: get_FREQUENZA};
var BLOCCO_0 = {get: get_BLOCCO};
export {
  FREQUENZA_0 as FREQUENZA,
  BLOCCO_0 as BLOCCO,
  Ascolto as Ascolto,
  clic as clic,
  cercaClic as cercaClic,
  confronta as confronta,
  avanzamento as avanzamento,
  battiti as battiti,
};
//endregion

//# sourceMappingURL=ascolto.mjs.map
