const v3 = new Uint16Array(10);
const v6 = new Int8Array(1.0);
function f8() {
    return v3;
}
function f9(a10, a11, a12) {
    a12[8] = a12;
    const v13 = a12[0];
    v13 + v13;
    return v6;
}
f9(1.0, Int16Array, v3);
f9(1.2155165826049186e+308, 1.2155165826049186e+308, v6);
f9(1.0, 1.0, f8);
%OptimizeMaglevOnNextCall(f9);
f9(1.0, 1.0, f8);
