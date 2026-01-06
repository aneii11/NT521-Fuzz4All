function f0() {
}
function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = a4.constructor;
    v8[Symbol.toPrimitive] = f0;
    try { v8(F2, F2, this); } catch (e) {}
}
const v12 = new F2(0);
new F2(v12);
new F2(F2);
