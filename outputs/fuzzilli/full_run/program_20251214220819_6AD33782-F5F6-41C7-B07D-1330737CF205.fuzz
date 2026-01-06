async function* f1(a2, a3, ...a4) {
    await 4;
    return yield 4;
}
f1(f1(4, f1, 4), 4, 4, f1, f1);
%OptimizeFunctionOnNextCall(f1);
f1();
