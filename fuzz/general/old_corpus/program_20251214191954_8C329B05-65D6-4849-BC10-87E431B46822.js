function f3() {
    return f3;
}
function f4(a5, a6, a7) {
    a6.g = a6;
    const v8 = a7.e;
    const v9 = v8 ?? v8;
    v9 ?? v9;
    const v11 = v8 ?? v8;
    const v12 = v11 ?? v11;
    v12 ?? v12;
    const v14 = {};
    const v15 = a7.g;
    v15 ?? v15;
    return v8;
}
const v17 = new f4(1.0, Int16Array, 10);
v17.constructor(f3, f3, f3);
%OptimizeMaglevOnNextCall(f4);
f4(1.0, 1.0, f3);
