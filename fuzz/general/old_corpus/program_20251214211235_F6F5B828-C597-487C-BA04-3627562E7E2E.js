function f4() {
    return 1.0;
}
function f5(a6, a7, a8) {
    a6 * a6;
    new a8();
    delete arguments[9];
    a6 ^ a6;
    return a8;
}
f5(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
f5(1.0, 1.0, f4);
%OptimizeMaglevOnNextCall(f5);
f5(1.0, 1.0, Int16Array);
