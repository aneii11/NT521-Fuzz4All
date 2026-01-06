function f0(a1, a2, ...a3) {
    arguments.toString(f0, arguments);
    return a1;
}
f0(f0, f0);
const v7 = f0();
%OptimizeMaglevOnNextCall(f0);
f0(v7, f0, v7);
