function f0() {
    const v2 = {
        next() {
            return this;
        },
    };
    return v2;
}
%PrepareFunctionForOptimization(f0);
%OptimizeMaglevOnNextCall(f0);
f0();
