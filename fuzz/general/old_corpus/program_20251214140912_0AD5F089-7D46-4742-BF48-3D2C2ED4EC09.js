function f0(a1, a2, a3) {
    return arguments;
    const v6 = Int8Array(a2, a2);
    function f7() {
        [] = v6;
        return a3;
    }
    Worker(f7);
    return f0;
}
const v10 = f0(f0, f0, f0);
f0(v10, v10, v10);
%OptimizeMaglevOnNextCall(f0);
f0();
