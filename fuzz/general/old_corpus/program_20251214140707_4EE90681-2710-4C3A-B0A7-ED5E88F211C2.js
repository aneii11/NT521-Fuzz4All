async function f1(a2, a3, a4, a5) {
    const v7 = Symbol.asyncDispose;
    const v13 = {
        [v7](a9, a10) {
            try {
                super.o(a5, Int32Array);
            } catch(e12) {
            }
            return this;
        },
    };
    await using v14 = v13;
    return v14;
}
f1(Int32Array, Int32Array, Int32Array, Int32Array);
