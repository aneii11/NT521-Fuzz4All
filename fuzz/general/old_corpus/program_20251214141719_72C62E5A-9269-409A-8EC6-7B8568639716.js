function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v2 = new F0();
function f3() {
    try { arguments.callee(); } catch (e) {}
    Object["assign"]("assign", v2);
    eval();
    for (let v11 = 0; v11 < 5; v11++) {
        arguments.e = arguments;
    }
    return eval;
}
f3();
