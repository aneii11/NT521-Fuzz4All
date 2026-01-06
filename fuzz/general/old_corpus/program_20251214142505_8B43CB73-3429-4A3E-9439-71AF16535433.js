function f3(a4, a5, a6) {
    const v7 = a5 << a5;
    let v8 = 10;
    for (; v8--;) {
        const v11 = Symbol.dispose;
        const v12 = class extends Int8Array {
            [v11](a14, a15, a16, a17) {
                return v12;
            }
        }
        const v18 = new v12();
        using v19 = v18;
        v19.reverse();
    }
    return v7;
}
const v21 = f3(1.2155165826049186e+308, 1.2155165826049186e+308);
f3(1.0, 1.0);
%OptimizeMaglevOnNextCall(f3);
f3(1.0, v21, f3);
