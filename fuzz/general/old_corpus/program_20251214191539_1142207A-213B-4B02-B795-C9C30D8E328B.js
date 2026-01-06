const v3 = new Uint16Array();
const v6 = new Int8Array(4096, 4096, 4096);
function f8() {
    return v3;
}
function f9(a10, a11, a12) {
    a12[7] = a12;
    return a11;
}
f9(1.0, Int16Array, v3);
f9(1.2155165826049186e+308, 4096, v6);
%OptimizeMaglevOnNextCall(f9);
f9(1.0, 1.0, f8);
