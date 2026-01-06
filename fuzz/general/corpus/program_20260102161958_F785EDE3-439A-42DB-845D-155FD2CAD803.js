function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
}
function f6() {
    return 1.0;
}
function f7(a8, a9, a10) {
    a10 !== a10;
    const v12 = a10[0];
    return v12 ^ v12;
}
f7(Uint16Array, F1, 1.0);
f7(1.0, Int16Array, Uint16Array);
%OptimizeMaglevOnNextCall(f7);
f7(1.0, 1.0, f6);
