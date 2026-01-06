function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F4(a6, a7, a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    a8.constructor();
}
try { new F4(F0, Date, 9007199254740991n); } catch (e) {}
