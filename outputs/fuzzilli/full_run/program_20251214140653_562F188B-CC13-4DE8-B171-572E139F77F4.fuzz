function* f0(a1, a2, a3) {
    return a1;
}
const v4 = f0();
v4.d = v4;
f0(v4, f0, f0);
%OptimizeMaglevOnNextCall(f0);
f0(v4, f0, f0);
