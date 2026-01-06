function F0() {
    if (!new.target) { throw 'must be called with new'; }
    function f2(a3) {
        const v4 = f2 !== a3;
        const v5 = v4 ? f2 : a3;
        v5.name;
        try { v5.call(v4); } catch (e) {}
        return this;
    }
    new Promise(f2);
}
new F0();
new F0();
new F0();
