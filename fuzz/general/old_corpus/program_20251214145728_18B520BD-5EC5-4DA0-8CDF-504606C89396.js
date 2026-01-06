%MajorGCForCompilerTesting();
new Int8Array(268435441);
function f3() {
    return Int8Array;
}
%PrepareFunctionForOptimization(f3);
%OptimizeFunctionOnNextCall(f3);
f3();
