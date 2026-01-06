const v2 = Symbol.toPrimitive;
Uint16Array[v2] = v2;
const v4 = Temporal.Instant;
try { new v4(Uint16Array); } catch (e) {}
