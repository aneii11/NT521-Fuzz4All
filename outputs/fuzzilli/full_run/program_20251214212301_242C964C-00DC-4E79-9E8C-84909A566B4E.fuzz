function f0(a1, a2, a3) {
    arguments[1] = arguments;
    return a3;
}
f0(f0, f0, f0);
f0();
%OptimizeMaglevOnNextCall(f0);
f0();
