function f0(a1, a2, a3) {
    let v4 = ++a2;
    v4--;
    return f0;
}
const v7 = f0(f0, f0(f0, f0, f0));
%OptimizeMaglevOnNextCall(f0);
f0(v7, f0, v7);
