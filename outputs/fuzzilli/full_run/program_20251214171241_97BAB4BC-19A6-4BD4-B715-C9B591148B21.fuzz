function f0() {
    return f0;
}
function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    a3.prototype = a3;
    const v5 = this.constructor;
    v5.caller = v5;
    try { new v5(a4, a3); } catch (e) {}
}
new F1(f0, F1);
