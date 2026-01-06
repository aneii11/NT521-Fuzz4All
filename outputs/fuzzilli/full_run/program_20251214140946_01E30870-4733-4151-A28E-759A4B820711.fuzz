function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
F0[3];
function f3() {
}
%SetAllocationTimeout(-1, 7);
%PrepareFunctionForOptimization(f3);
%OptimizeMaglevOnNextCall(f3);
f3();
