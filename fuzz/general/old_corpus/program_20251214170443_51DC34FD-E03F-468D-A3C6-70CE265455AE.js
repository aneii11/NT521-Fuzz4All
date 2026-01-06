function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = Temporal.Instant;
    try { v7.compare(v7, F0); } catch (e) {}
}
new F2(F2, F2);
