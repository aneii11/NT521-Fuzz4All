function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
}
function f7(a8) {
    Object.defineProperty(a8, F1, { writable: true, value: 268435456 });
    return a8;
}
try { f7(); } catch (e) {}
