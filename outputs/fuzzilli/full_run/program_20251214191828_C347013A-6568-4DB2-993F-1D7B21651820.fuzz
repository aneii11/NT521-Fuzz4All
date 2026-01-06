function f1() {
    return Symbol;
}
function F3(a5, a6, a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v9 = a5.constructor;
    v9.name;
    v9[Symbol] = f1;
}
const v11 = new F3(0);
const t10 = v11.constructor;
new t10(0);
