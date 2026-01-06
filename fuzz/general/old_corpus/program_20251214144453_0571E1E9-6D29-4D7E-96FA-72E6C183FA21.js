function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
const v3 = %WasmStruct();
try { v3.__proto__ = F0; } catch (e) {}
