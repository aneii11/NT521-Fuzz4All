function f2() {
    for (let v9 = 0; v9 < 50; v9++) {
        function f12(a13, a14, a15, ...a16) {
        }
        f12(f12, BigUint64Array, 10, v9);
        f12(BigUint64Array, 13, v9, -167982040, Int32Array, v9, v9, v9);
        f12(8n, Int32Array, v9, -53430);
        f12(-167982040, -53430, v9, 13, 13);
        class C22 {
        }
        C22();
    }
}
function F25(a27, a28, a29, a30) {
    if (!new.target) { throw 'must be called with new'; }
    const v31 = a27.constructor;
    v31[Symbol.toPrimitive] = f2;
    try { v31(F25, F25); } catch (e) {}
}
const v35 = new F25(0);
new F25(v35);
new F25(F25);
