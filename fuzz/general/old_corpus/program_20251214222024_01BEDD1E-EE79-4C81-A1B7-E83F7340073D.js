function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
try { JSON.parse(F0); } catch (e) {}
