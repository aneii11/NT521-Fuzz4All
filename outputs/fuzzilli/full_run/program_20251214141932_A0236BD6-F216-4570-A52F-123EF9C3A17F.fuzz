function F0() {
    if (!new.target) { throw 'must be called with new'; }
    with (F0) {
        try { f(); } catch (e) {}
    }
}
new F0();
