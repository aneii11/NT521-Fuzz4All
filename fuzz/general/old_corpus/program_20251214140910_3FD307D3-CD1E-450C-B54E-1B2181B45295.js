function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    const v3 = this.constructor;
    try { new v3(v3, F0, this, v3); } catch (e) {}
    function F6(a8, a9) {
        if (!new.target) { throw 'must be called with new'; }
        this.f = 10;
    }
    const v10 = new F6(this, F0);
    for (const v11 in v10) {
    }
}
new F0(F0);
