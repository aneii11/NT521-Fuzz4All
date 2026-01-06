function F1(a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.g = Uint32Array;
}
const v6 = new F1(F1, Uint32Array, Uint32Array);
const t5 = v6.g;
const v8 = new t5();
const v10 = this.DisposableStack;
try { v10.apply(v6, v8); } catch (e) {}
