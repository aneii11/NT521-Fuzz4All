function f1(a2, a3, a4, a5) {
    Temporal.ZonedDateTime.from(a4);
    return a2;
}
try { f1(-9223372036854775807, f1, f1); } catch (e) {}
