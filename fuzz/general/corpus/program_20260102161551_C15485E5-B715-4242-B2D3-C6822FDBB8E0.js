const v1 = new WeakMap();
function f2(a3, a4) {
    const v14 = {
        p(a6, a7, ...a8) {
            return this;
        },
        [a3](a10, a11, a12, a13) {
        },
    };
    return a4;
}
f2(WeakMap);
f2(v1);
f2();
