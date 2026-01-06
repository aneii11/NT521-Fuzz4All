function f0() {
    return f0;
}
function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this.constructor;
    try { v5.apply(); } catch (e) {}
    /f/dum;
    try { new v5(a4, a3); } catch (e) {}
    a3();
}
new F1(f0, F1);
