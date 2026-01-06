function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = new Int16Array(3832);
    for (const v9 of v8) {
        const v11 = {};
        v11.g = Math;
        const v13 = v11.g.clz32();
        v13 % v13;
    }
    try { this(F0, a2, this, F0, this); } catch (e) {}
}
new F0();
