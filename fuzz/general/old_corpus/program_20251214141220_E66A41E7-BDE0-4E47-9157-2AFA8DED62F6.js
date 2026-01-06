function f1(a2, a3, a4, a5) {
    a4.millisecond = f1;
    const v7 = Temporal.ZonedDateTime;
    v7.from(a4);
    return v7;
}
try { f1(-9223372036854775807, f1, f1); } catch (e) {}
