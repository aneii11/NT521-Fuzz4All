function f0() {
    return f0;
}
function F5(a7, a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    a9[4];
    this.e = 2765;
}
const v12 = new F5(f0, Int32Array, "symbol");
new F5(3103, 2765, v12);
const v16 = new Int16Array(786);
for (const v17 in v16) {
    function f18(a19, a20, a21) {
        a19.d = a19;
        return a19;
    }
    const v22 = f18(F5);
    try { v22.d(F5, v17, f18); } catch (e) {}
}
