try {
    function F1() {
        if (!new.target) { throw 'must be called with new'; }
        try { this.b = this; } catch (e) {}
    }
    ("values").iterator;
    const v5 = {};
    [326.5288818373167,1000000000000.0,2.2250738585072014e-308,1000000000000.0,-1.7976931348623157e+308,0.7723418284474413];
    function F10(a12, a13, a14, a15) {
        if (!new.target) { throw 'must be called with new'; }
        this.c = this;
        this.d = this;
    }
    const v16 = new F10(F1, F1, 3n);
    new F10();
    new F10(-4.0, v5, 11911, v16);
    function F20(a22, a23, a24, a25) {
        if (!new.target) { throw 'must be called with new'; }
        let v26 = 0;
        for (let i = 0; i < 5; i++) {
            for (let i = 0; i < 25; i++) {
                function f28(a29, a30, a31) {
                    [a30];
                    return f28;
                }
                f28(f28, a22, this);
            }
            v26++;
        }
    }
    new F20();
    try {
    const t0 = "string";
    t0();
    } catch (e) {}
    class C38 {
    }
} catch(e39) {
}
