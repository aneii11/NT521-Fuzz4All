let v2 = new Int32Array(1000);
function f3(a4, a5, a6) {
    const v7 = a5 << a5;
    let v8 = 10;
    v8 >>> v2;
    for (;
        (() => {
            const v10 = v8--;
            v10 >> v10;
            return v10;
        })();
        ) {
    }
    return v7;
}
f3();
const v13 = f3();
v2--;
%OptimizeMaglevOnNextCall(f3);
f3(v13, Int32Array, v13);
