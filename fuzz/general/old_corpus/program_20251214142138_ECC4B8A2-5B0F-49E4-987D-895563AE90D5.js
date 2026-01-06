function f1() {
    return f1;
}
function f4() {
    return f4;
}
function f5(a6, a7, a8) {
    a8.e;
    return f1;
}
f5(f1, f1, true);
f5(1.2155165826049186e+308, 1.2155165826049186e+308, 1.0);
f5(1.0, 1.0, f4);
%OptimizeMaglevOnNextCall(f5);
f5(1.0, 1.0, f4);
