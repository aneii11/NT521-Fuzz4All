function f0(a1, a2) {
    return a2;
}
%OptimizeFunctionOnNextCall(f0);
function f3(a4, a5, a6, a7) {
    %MajorGCForCompilerTesting();
    return a5;
}
new Promise(f3);
