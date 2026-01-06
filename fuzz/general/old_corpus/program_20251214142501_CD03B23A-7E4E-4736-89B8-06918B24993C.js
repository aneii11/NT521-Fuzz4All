function f0() {
    return f0;
}
const v2 = Symbol.iterator;
const v4 = {
    [v2]() {
    },
};
v4.e = v4;
function f5(a6, a7, a8) {
    for (const v9 in a8) {
    }
    return a6;
}
f5(f5, f0, v4);
