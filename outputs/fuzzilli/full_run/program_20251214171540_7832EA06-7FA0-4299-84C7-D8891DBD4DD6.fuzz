function f0(a1, a2, a3) {
    a1 >>> a1;
    gc();
    return f0;
}
f0();
f0();
%OptimizeMaglevOnNextCall(f0);
f0();
