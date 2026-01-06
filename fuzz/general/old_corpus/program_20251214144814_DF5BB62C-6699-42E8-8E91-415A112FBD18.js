function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
}
new F1(toString);
