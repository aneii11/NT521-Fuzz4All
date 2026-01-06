const v3 = new Int8Array();
function f5() {
    return 1.2155165826049186e+308;
}
function f6(a7, a8, a9) {
    let v10;
    try { v10 = a9.find(-1073741824); } catch (e) {}
    v10 ?? v10;
    const v12 = a8 << a8;
    const v13 = v12 * v12;
    v13 === v13;
    const v15 = a9.constructor;
    let v16 = 10;
    for (; v16--;) {
        const v19 = Symbol.dispose;
        const v20 = class extends Int8Array {
            [v19](a22, a23, a24, a25) {
                return v20;
            }
        }
        const v26 = v20.prototype;
        let v27;
        try { v27 = v26.copyWithin(v19, v15); } catch (e) {}
        v27 ?? v27;
        const v29 = new v20();
        using v30 = v29;
    }
    return 1.0;
}
f6(1.2155165826049186e+308, 1.2155165826049186e+308, v3);
f6(1.0, 1.0, f5);
%OptimizeMaglevOnNextCall(f6);
f6(1.0, 1.0, f5);
