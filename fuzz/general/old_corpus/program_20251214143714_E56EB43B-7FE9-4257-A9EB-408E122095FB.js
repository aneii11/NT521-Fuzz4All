function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    with (Date) {
        try { prototype.toLocaleDateString(); } catch (e) {}
    }
}
new F0(F0);
