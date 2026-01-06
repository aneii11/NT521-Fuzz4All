for (let v0 = 0; v0 < 5; v0++) {
    function F1(a3, a4) {
        if (!new.target) { throw 'must be called with new'; }
        const v5 = this.constructor;
        try { new v5(F1); } catch (e) {}
        a3--;
        this.b = a3;
    }
    new F1();
}
