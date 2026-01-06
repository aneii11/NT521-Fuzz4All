function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function f2(a3, a4) {
    return a3 in a3;
}
F0[Symbol.toPrimitive] = f2;
try { Symbol(F0); } catch (e) {}
