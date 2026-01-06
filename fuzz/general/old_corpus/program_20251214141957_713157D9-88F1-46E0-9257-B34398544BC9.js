function f1(a2, a3, a4) {
    const v6 = class extends Int8Array {
        [Symbol](a8, a9, a10, a11) {
            return v6;
        }
    }
    let v12;
    try { v12 = v6(); } catch (e) {}
    return v12;
}
const v13 = f1();
const v14 = f1(v13, Int8Array, f1);
%OptimizeMaglevOnNextCall(f1);
f1(v13, v14, v14);
