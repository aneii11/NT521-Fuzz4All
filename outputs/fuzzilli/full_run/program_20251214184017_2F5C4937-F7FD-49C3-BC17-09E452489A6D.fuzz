for (let v1 = 0; v1 < 5; v1++) {
    function F2(a4, ...a5) {
        if (!new.target) { throw 'must be called with new'; }
        const v6 = this.constructor;
        v6.bind(Date);
        try { new v6(); } catch (e) {}
    }
    new F2(F2);
}
