function f0() {
    return f0();
}
const v3 = Temporal.Instant;
v3.valueOf = f0;
try { v3.fromEpochMilliseconds(v3); } catch (e) {}
