const v5 = new Uint16Array(10);
const v8 = new Int8Array(1.0);
function f10() {
}
function f11(a12, a13, a14) {
    const v15 = a14[0];
    v15 + v15;
}
f11(1.0, Int16Array, v5);
f11(1.2155165826049186e+308, 4096, v8);
%OptimizeMaglevOnNextCall(f11);
f11(1.0, 1.0, f10);
const t11 = 16;
t11.byteLength += -6.181488740345893;
const v25 = new Array(65525);
Object(v25);
new Int8Array(268435441);
