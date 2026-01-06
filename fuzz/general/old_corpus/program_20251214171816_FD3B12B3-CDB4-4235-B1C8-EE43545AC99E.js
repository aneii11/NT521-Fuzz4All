function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = Temporal.Instant;
    try { v5.compare(v5); } catch (e) {}
}
new F0();
