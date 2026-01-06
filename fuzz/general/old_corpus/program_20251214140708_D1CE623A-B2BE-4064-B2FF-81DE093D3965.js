function f0(a1, a2, a3) {
    const v4 = ~a2;
    v4 === v4;
    let v6 = 10;
    for (;
        (() => {
            const v7 = v6--;
            v7 - v7;
            return v7;
        })();
        ) {
    }
    return f0;
}
const v9 = f0();
const v10 = f0(f0, v9, f0);
%OptimizeMaglevOnNextCall(f0);
f0(v9, v10, v10);
