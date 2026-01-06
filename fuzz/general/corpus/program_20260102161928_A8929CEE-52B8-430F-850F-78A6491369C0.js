function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    let v5 = a2 * a2;
    v5--;
    const v7 = this.constructor;
    try { new v7(); } catch (e) {}
}
new F0();
new F0();
