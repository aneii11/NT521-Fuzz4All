function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
}
function f4() {
    return f4;
}
const v7 = new Proxy(F0, {});
v7.valueOf = f4;
