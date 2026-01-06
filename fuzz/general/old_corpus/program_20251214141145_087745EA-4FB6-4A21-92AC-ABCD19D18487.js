function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new Float32Array(227);
    for (const v5 of v4) {
        try { Temporal.PlainTime(Temporal, Temporal, v4, Temporal, v5); } catch (e) {}
    }
}
new F0();
