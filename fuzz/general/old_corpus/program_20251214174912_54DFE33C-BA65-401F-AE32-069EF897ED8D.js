function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    delete arguments[9];
}
new F0();
