function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.d = a5;
}
const v6 = new F1();
const v7 = new F1(F1, v6, F1);
for (const v8 in v7) {
}
v6.__proto__ = Uint32Array;
