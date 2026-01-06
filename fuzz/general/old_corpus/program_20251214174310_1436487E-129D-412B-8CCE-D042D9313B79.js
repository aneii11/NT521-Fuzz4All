let v1;
try {
const t0 = 256;
v1 = t0();
} catch (e) {}
const v3 = Temporal.Instant;
try { v3.from(v1); } catch (e) {}
