function f1() {
    return f1;
}
function F2(a4, ...a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(f1); } catch (e) {}
    a4.prototype = a4;
}
new F2(Map);
new F2(Map);
new F2(F2);
