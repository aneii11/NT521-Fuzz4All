function f0(a1, a2, a3, a4) {
    %MajorGCForCompilerTesting();
    return a2;
}
new Promise(f0);
