function f1() {
    return -2.220446049250313e-16;
}
function F2(a4, ...a5) {
    if (!new.target) { throw 'must be called with new'; }
}
function f6() {
    return f1;
}
const v7 = {};
v7.set = f1;
const v9 = new Proxy(F2, v7);
v9.valueOf = f6;
