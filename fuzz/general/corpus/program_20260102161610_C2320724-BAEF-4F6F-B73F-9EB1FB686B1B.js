function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7(a4, this); } catch (e) {}
    a3 + a3;
    this.h = F1;
    this.h = a4;
}
const v10 = new F1(13, F1, 13, 13);
new F1(v10, v10, 13, 13);
new F1(F1, 13);
