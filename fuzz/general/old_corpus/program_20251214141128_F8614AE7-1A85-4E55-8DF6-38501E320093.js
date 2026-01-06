function f1() {
    return f1;
}
f1.a = f1;
function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
}
function f6(a7, a8) {
    return a7;
}
F2[Symbol.toPrimitive] = f6;
