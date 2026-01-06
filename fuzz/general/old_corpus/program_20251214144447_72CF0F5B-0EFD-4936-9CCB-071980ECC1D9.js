function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(); } catch (e) {}
    for (let i = 0; i < 5; i++) {
    }
    delete this[4];
}
new F0(F0, F0, F0, F0);
