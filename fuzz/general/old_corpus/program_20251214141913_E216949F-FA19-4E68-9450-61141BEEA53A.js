const v1 = {};
v1.c = v1;
new Map();
function F6(a8, a9, a10, a11) {
    if (!new.target) { throw 'must be called with new'; }
}
new F6(v1, Int32Array, Int32Array);
function f14() {
}
f14();
for (let v17 = 0; v17 < 77; v17++) {
    try { Array.isArray(); } catch (e) {}
    f14.apply(null, Array(65526));
}
