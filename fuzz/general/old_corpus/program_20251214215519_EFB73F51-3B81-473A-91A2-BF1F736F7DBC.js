function f2(a3, a4, ...a5) {
    f2(Float32Array, 64, ...Float32Array, a4, ...a5);
}
try { f2(); } catch (e) {}
function f8(a9, a10, a11) {
}
new Worker(f8, { type: "function" });
