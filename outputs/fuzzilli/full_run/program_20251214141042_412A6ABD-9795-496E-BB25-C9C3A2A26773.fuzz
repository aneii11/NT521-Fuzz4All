function f0() {
    function f1(a2, a3, a4) {
        a2.length;
        %MajorGCForCompilerTesting();
    }
    const v7 = new Promise(f1);
    return v7;
}
f0();
f0();
%OptimizeFunctionOnNextCall(f0);
f0();
