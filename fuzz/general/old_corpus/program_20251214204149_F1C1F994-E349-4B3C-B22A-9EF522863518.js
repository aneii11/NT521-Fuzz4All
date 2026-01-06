function f3() {
    return 1.0;
}
function f4(a5, a6, a7) {
    const v8 = a5 >>> a5;
    v8 == v8;
    const v10 = a5++;
    const v11 = v10 + v10;
    v11 & v11;
    a6.g = a6;
    const v13 = a7.e;
    const v14 = v13 ?? v13;
    v14 ?? v14;
    const v16 = v13 ?? v13;
    const v17 = v16 ?? v16;
    const v18 = v17 ?? v17;
    v18 ?? v18;
    const v20 = v17 ?? v17;
    const v21 = v20 ?? v20;
    v21 ?? v21;
    const v23 = v13 ?? v13;
    const v24 = v23 ?? v23;
    v24 ?? v24;
    const v26 = v23 ?? v23;
    v26 ?? v26;
    const v28 = {};
    const v29 = a7.g;
    v29 ?? v29;
    return v29;
}
const v31 = new f4(1.0, Int16Array, 10);
v31.constructor(f3, f3, f3);
%OptimizeMaglevOnNextCall(f4);
f4(1.0, 1.0, f3);
