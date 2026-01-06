const v2 = new Int8Array();
function f4() {
    return Int8Array;
}
function f5(a6, a7, a8) {
    a8.e = 1.2155165826049186e+308;
    a8.e = a8;
    return a6;
}
f5(1.2155165826049186e+308, 1.2155165826049186e+308, v2);
f5(1.0, 1.0, f4);
%OptimizeMaglevOnNextCall(f5);
f5(1.0, 1.0, f4);
