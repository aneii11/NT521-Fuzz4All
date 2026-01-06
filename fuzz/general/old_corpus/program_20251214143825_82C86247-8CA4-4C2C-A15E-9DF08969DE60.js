function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
for (let v3 = 0; v3 < 50; v3++) {
    class C4 {
    }
    C4.name[2];
    try { ("n").match(v3, ...v3); } catch (e) {}
}
new F0();
