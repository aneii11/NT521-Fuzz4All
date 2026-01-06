function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v2 = [1024,-13,16,2147483649,3,65537,607308562,-9007199254740992,-14,14];
    function F4(a6, a7, a8) {
        if (!new.target) { throw 'must be called with new'; }
        a8.caller;
    }
    try { new F4(v2, WeakSet, WeakSet); } catch (e) {}
}
new F0();
