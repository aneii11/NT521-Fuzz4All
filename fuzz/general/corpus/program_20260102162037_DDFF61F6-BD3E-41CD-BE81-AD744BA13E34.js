function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    function F5(a7, a8) {
        if (!new.target) { throw 'must be called with new'; }
        const v9 = this.constructor;
        v9.arguments;
        try { new v9(false, false); } catch (e) {}
    }
    new F5(a3, false);
}
new F0(F0, F0);
const v14 = new F0();
new F0(v14, F0);
