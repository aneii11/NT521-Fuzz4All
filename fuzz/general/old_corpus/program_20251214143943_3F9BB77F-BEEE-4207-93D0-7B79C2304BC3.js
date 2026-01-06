function f0() {
    for (let v3 = 0; v3 < 5; v3++) {
        v3 * v3;
        class C5 {
        }
        try { ("n").match(v3, ...v3, WeakMap); } catch (e) {}
    }
    return "n";
}
function F7(a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    f0();
    %PrepareFunctionForOptimization(f0);
    %OptimizeFunctionOnNextCall(f0);
    f0();
}
new F7(f0, f0);
