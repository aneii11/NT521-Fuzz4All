function f0(a1, a2, a3) {
    try { this.externalizeString(); } catch (e) {}
    return f0;
}
const v6 = f0();
f0();
%OptimizeMaglevOnNextCall(f0);
f0(v6, v6, v6);
