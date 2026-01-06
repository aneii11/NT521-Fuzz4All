Date();
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.b = a4;
}
async function f6(a7, a8, a9) {
    const v11 = Symbol.asyncDispose;
    class C12 extends F2 {
        [v11](a14, a15) {
            super.f = a14;
        }
    }
    const v16 = new C12();
    await using v17 = v16;
    return v17;
}
f6();
