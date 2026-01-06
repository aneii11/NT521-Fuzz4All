async function* f1(a2, a3) {
    yield* 1e-15;
    return f1;
}
const v4 = f1(1e-15, 1e-15);
f1(v4, v4);
%OptimizeFunctionOnNextCall(f1);
f1();
