function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
for (const v7 of Array(1000)) {
}
function F9(a11, a12) {
    if (!new.target) { throw 'must be called with new'; }
}
class C13 {
    static {
        try { F9(this, C13, ...C13); } catch (e) {}
    }
}
