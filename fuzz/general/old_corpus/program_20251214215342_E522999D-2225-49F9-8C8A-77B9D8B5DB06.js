function f1() {
    return "currencyDisplay";
}
function f3(a4, a5, a6) {
    const v7 = a5 << a5;
    const t4 = Array();
    t4[182] = -2.2250738585072014e-308;
    ("currencyDisplay").substring(1.2155165826049186e+308, "currencyDisplay", f1, v7);
    return 1.2155165826049186e+308;
}
const v12 = f3();
const v13 = f3(f3, v12, v12);
%OptimizeMaglevOnNextCall(f3);
f3("currencyDisplay", v13, 1.2155165826049186e+308);
