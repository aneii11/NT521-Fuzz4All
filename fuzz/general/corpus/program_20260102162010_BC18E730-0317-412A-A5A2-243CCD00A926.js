function f1() {
    return f1;
}
function f4() {
    return f4;
}
Object.defineProperty(Int8Array, "e", { configurable: true, get: f4 });
function f6() {
    return f6;
}
function f7(a8, a9, a10) {
    a10.g = a9;
    a10.e;
    const v12 = a10.g;
    v12 ?? v12;
    return a10;
}
f7(f1, f1, true);
f7(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
f7(1.0, 1.0, f6);
%OptimizeMaglevOnNextCall(f7);
f7(1.0, 1.0, f6);
