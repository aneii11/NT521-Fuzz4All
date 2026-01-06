function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
function f6() {
    return f6;
}
function f7(a8, a9, a10) {
    a10 << a10;
    const v12 = a10[0];
    v12 ^ v12;
    return f7;
}
f7(Uint16Array, F0, 1.0);
f7(1.0, Int16Array, Uint16Array);
%OptimizeMaglevOnNextCall(f7);
f7(1.0, 1.0, f6);
