function f1(a2, a3, a4) {
    (a2 ? "" : "") + "";
    return a2;
}
f1(f1, f1(f1, "", f1), "");
%OptimizeMaglevOnNextCall(f1);
f1();
