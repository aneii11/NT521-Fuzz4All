function f1(a2, a3, a4) {
    const v5 = a4 ?? a4;
    return arguments;
    const v8 = Int8Array(arguments, v5, a2);
    const v10 = Uint32Array();
    function f11() {
        [] = v8;
        const v15 = {
            [Symbol]() {
                v10[0];
            },
        };
        return a3;
    }
    return f1;
}
f1();
const v17 = f1(-2.64833708629451, -2.64833708629451);
v17[1] = v17;
%OptimizeMaglevOnNextCall(f1);
f1();
