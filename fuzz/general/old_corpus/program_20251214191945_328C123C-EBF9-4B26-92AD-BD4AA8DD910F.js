function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = gc();
    function F5() {
        if (!new.target) { throw 'must be called with new'; }
        const v9 = new Float64Array(257);
        for (const v10 in v9) {
            try { v10.raw(gc, v10, v10, v4); } catch (e) {}
        }
        this.g = 268435441;
    }
    new F5();
}
new F0();
new F0();
