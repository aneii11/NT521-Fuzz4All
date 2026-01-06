function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = new F0();
const v3 = new F0();
v2 >= v3;
new Int16Array(2657);
const v11 = new Int16Array(786);
with (Uint8Array) {
    try { Uint8Array(v11, 786, 786); } catch (e) {}
}
