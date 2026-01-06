function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    try { new v4(a3, v4); } catch (e) {}
}
const v6 = new F0();
const v7 = { ...v6 };
v6.e = F0;
