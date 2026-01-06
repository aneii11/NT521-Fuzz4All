const v4 = new Uint16Array(10);
const v7 = new Int8Array(1.0);
function f9() {
    return Uint16Array;
}
function f10(a11, a12, a13) {
    a13[1];
    a11 >>> a11;
    const v16 = a13[0];
    v16 + v16;
    return v16 + v16;
}
f10(1.0, Int16Array, v4);
f10(1.2155165826049186e+308, Uint8ClampedArray, v7);
%OptimizeMaglevOnNextCall(f10);
f10(1.0, 1.0, f9);
