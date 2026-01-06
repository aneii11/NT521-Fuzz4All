for (let v0 = 0; v0 < 10; v0++) {
    function F1(a3, ...a4) {
        if (!new.target) { throw 'must be called with new'; }
        const v5 = this.constructor;
        const v6 = v5.bind(v5);
        try { new v6(); } catch (e) {}
    }
    new F1(v0, F1, v0, F1, v0);
    v0++;
    v0--;
}
