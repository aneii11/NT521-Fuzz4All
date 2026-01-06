function f3() {
    return Uint8Array;
}
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = this.constructor;
    try { new v8("toString"); } catch (e) {}
    a6.isPrototypeOf(Uint8Array);
}
new F4(f3);
const v12 = new F4(86);
const v13 = new Uint8Array(v12, 86, 86);
try { v13.setFromHex(); } catch (e) {}
