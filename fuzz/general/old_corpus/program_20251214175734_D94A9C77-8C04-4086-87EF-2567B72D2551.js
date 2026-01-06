async function f1(a2) {
    const v3 = Symbol.asyncDispose;
    const v4 = class {
        [v3](a6, ...a7) {
            this.isPrototypeOf(a7, a6, v4);
            try { a7.findIndex(Symbol); } catch (e) {}
        }
    }
    const v10 = new v4();
    await using v11 = v10;
    return Symbol;
}
for (let v12 = 0; v12 < 100; v12++) {
    f1();
}
