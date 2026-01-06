function f0() {
    return f0;
}
function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    Intl.getCanonicalLocales(f0);
}
new F1();
