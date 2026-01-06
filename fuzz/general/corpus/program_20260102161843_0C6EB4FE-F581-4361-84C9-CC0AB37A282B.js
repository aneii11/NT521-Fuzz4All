function f0(a1, a2, a3) {
    new Uint16Array(a3);
    delete arguments[9];
    return a1 ^ a1;
}
f0();
f0();
%OptimizeMaglevOnNextCall(f0);
f0();
