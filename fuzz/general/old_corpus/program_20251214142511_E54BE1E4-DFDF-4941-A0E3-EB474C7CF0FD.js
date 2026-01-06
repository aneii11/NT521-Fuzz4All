function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    function F4(a6, ...a7) {
        if (!new.target) { throw 'must be called with new'; }
        const v8 = this.constructor;
        v8.name;
        try { new v8(); } catch (e) {}
    }
    new F4(a3, a3, F0, a3, F0);
}
new F0();
new F0();
