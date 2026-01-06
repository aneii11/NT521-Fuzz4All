function f1() {
    "p" + 1929;
    return f1;
}
f1.call();
const v5 = f1();
function F6(a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    %OptimizeFunctionOnNextCall(a9);
    f1();
}
new F6(v5, v5);
