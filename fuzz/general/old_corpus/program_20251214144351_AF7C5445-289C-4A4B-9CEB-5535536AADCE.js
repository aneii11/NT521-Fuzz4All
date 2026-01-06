function f0(a1, a2, a3, a4) {
    function f5() {
        return f0;
    }
    for (let v6 = 0; v6 < 5; v6++) {
        f5();
        %OptimizeFunctionOnNextCall(f5);
    }
    return f0;
}
const v8 = f0();
f0(v8, v8, v8, f0);
