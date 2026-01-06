function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    let v7;
    try { v7 = new v6(F0, F0, this); } catch (e) {}
    v7 << v7;
}
const v9 = new F0();
new F0(F0, F0, v9, v9);
