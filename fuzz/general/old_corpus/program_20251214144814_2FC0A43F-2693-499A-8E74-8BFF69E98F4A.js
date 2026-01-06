function f0() {
    return f0;
}
function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this.constructor;
    Math.log10(null);
    let v9;
    try { v9 = new v5(a4, a3); } catch (e) {}
    a3(f0, F1, F1, v9);
}
new F1(f0, F1);
