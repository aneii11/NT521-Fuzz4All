function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = [F0,F0,F0,F0];
function f3() {
    return f3;
}
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = this.constructor;
    try { v8.apply(F0, v2); } catch (e) {}
    try { new v8(a7, a6); } catch (e) {}
    a6();
}
new F4(f3, F4);
