function f0(a1, a2, a3) {
    const v4 = a1 >>> a1;
    v4 <= v4;
    return f0;
}
const v6 = f0();
const v7 = f0();
%OptimizeMaglevOnNextCall(f0);
f0(v7, f0, v6);
