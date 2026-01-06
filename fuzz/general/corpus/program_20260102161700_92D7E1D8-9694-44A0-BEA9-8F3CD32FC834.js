function F1() {
    if (!new.target) { throw 'must be called with new'; }
    F1.d = -38175.45124514506;
}
const v3 = new F1();
const v6 = new Int8Array(v3, F1, v3);
function f8() {
    return 1.2155165826049186e+308;
}
function f9(a10, a11, a12) {
    a12.e = a12;
    return 1.0;
}
f9(1.2155165826049186e+308, 1.2155165826049186e+308, v6);
f9(1.0, 1.0, f8);
%OptimizeMaglevOnNextCall(f9);
f9(1.0, 1.0, 1.2155165826049186e+308);
