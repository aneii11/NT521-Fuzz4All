function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
    a3.h = a3;
}
try { new F1(null); } catch (e) {}
