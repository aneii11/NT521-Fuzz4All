function f1(a2) {
    %OptimizeFunctionOnNextCall(Object);
    switch (this) {
        default:
            break;
    }
    return Object;
}
new Worker(f1, { type: "function" });
