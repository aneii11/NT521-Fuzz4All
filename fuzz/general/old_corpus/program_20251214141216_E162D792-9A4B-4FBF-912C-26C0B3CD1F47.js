function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
F1.toString = Symbol;
F1.__lookupSetter__(F1);
