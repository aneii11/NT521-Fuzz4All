const v2 = new Uint8ClampedArray(5, 5);
v2[-1];
async function f4(a5, a6, a7) {
    const v9 = Symbol.asyncDispose;
    class C10 {
        [v9](a12, ...a13) {
            super.e ||= 5;
        }
    }
    const v14 = new C10();
    await using v15 = v14;
    return v15;
}
f4();
