function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
const v3 = new F0(F0);
try { JSON.parse(v3); } catch (e) {}
