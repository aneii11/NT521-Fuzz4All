function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
}
function F5(a7, ...a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v9 = (37789n).constructor;
    try { v9.asUintN(F5, F0); } catch (e) {}
}
new F5();
