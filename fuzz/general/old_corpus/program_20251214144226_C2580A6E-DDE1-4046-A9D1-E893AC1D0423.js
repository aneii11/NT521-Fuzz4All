function F0() {
    if (!new.target) { throw 'must be called with new'; }
    new Uint8Array(1073741824);
}
new F0();
function f6(a7, a8, a9) {
    try { a9(); } catch (e) {}
}
for (let v11 = 0; v11 < 100; v11++) {
    f6(v11, v11, f6);
}
