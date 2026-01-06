let v0 = Infinity;
v0--;
function f2() {
    return v0;
}
%PrepareFunctionForOptimization(f2);
%OptimizeFunctionOnNextCall(f2);
f2();
