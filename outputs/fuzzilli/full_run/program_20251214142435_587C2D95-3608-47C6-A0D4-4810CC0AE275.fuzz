function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
F1[Symbol.toPrimitive] = Symbol;
try { Date.parse(F1); } catch (e) {}
