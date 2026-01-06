function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    function F6() {
        if (!new.target) { throw 'must be called with new'; }
    }
    const v9 = new Set();
    function F10(a12, a13, a14) {
        if (!new.target) { throw 'must be called with new'; }
        const v15 = this.constructor;
        try { new v15(v9, F6, F6); } catch (e) {}
        a14 * a14;
    }
    new F10(v9, F0, this);
    gc({});
}
new F0(F0, F0, F0, F0);
new F0();
gc();
