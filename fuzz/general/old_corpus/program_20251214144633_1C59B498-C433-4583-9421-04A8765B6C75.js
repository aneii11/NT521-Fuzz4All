for (let i = 0; i < 10; i++) {
    function F1(a3, a4) {
        if (!new.target) { throw 'must be called with new'; }
        const v5 = this.constructor;
        try { new v5(); } catch (e) {}
        WeakMap == WeakMap;
        for (let i = 0; i < 5; i++) {
        }
    }
    new F1();
}
