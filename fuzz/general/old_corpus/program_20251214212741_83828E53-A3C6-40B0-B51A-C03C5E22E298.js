function f0() {
    return f0;
}
const v2 = Temporal.Instant;
try { v2.compare(f0); } catch (e) {}
