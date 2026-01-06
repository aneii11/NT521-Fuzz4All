function f1() {
    const v4 = { maxByteLength: 4294967295 };
    const v6 = new SharedArrayBuffer(16, v4);
    try { v6(); } catch (e) {}
    const v9 = new Uint16Array(v6);
    v9[2] = v9;
    return v4;
}
async function f10(a11, a12, a13, a14) {
    Object.defineProperty(Symbol, "g", { writable: true, enumerable: true, get: Symbol });
    return Symbol;
}
f10().catch(f1);
