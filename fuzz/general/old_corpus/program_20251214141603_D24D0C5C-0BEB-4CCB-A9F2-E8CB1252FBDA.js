function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
const v3 = new F0();
for (let i = 0; i < 100; i++) {
    const v4 = %WasmStruct();
    v3.__proto__ = v4;
}
