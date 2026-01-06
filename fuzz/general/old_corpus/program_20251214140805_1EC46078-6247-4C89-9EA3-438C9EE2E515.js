const v0 = [];
function* f1(a2, a3, a4) {
    v0.e = a4;
    yield a4;
    void f1;
    yield* a4;
}
const v7 = f1(v0, f1, v0);
const v8 = f1(v7, v0, v0);
%OptimizeMaglevOnNextCall(f1);
f1(v7, v8, v7);
