function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    a2 % a2;
    const v6 = this.constructor;
    try { new v6(); } catch (e) {}
}
const v8 = new F0(F0, F0, F0);
new F0(F0, v8, v8);
