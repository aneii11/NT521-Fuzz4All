async function f1(a2) {
    const v3 = Symbol.asyncDispose;
    const v4 = class {
        [v3](a6, ...a7) {
            this[Symbol.toStringTag] = this;
        }
    }
    const v9 = new v4();
    await using v10 = v9;
    return Symbol;
}
for (let v11 = 0; v11 < 100; v11++) {
    f1(v11);
}
