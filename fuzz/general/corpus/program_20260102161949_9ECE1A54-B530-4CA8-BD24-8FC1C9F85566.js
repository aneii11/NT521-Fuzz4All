const v0 = [];
async function f4(a5, a6) {
    const v8 = Symbol.asyncDispose;
    const v9 = class extends Uint16Array {
        [v8](a11, a12, a13, a14) {
            super[a6] = v0;
        }
    }
    const v15 = new v9();
    await using v16 = v15;
    return v8;
}
f4("b", "NFD");
