function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    try { a6.fromBase64(); } catch (e) {}
}
new F2(Uint8Array, false, Uint8Array);
const v12 = Array();
v12[0] = v12;
Reflect.apply(Object.freeze, -128, v12);
