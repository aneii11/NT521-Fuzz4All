function f1(a2, a3) {
    return `f${9007199254740992}1073741825`;
}
f1(f1, 9007199254740992);
const v6 = f1();
%OptimizeFunctionOnNextCall(f1);
f1(v6, 9007199254740992);
