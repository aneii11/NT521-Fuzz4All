function f3() {
    return 10;
}
function f4(a5, a6, a7) {
    const v8 = a7.h;
    const v9 = v8 ** v8;
    v9 && v9;
    return a7;
}
const v11 = new f4(1.0, Int16Array, 10);
v11.constructor(f3, f3, f3);
%OptimizeMaglevOnNextCall(f4);
f4(1.0, 1.0, f3);
