function F0() {
    if (!new.target) { throw 'must be called with new'; }
    this.e = -536870912;
}
async function f3(a4, a5, a6, a7) {
    const v9 = Symbol.asyncDispose;
    class C10 extends F0 {
        [v9](a12, a13, a14, a15) {
            super.e = a14;
        }
    }
    const v16 = new C10();
    await using v17 = v16;
    return v16;
}
f3(F0, f3, F0, f3);
