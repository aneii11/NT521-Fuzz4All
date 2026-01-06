function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
}
function f5(a6, a7) {
    F0.c >>= 18314n;
    return 18314n;
}
try { f5(); } catch (e) {}
