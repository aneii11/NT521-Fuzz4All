try {
    [];
    function F1() {
        if (!new.target) { throw 'must be called with new'; }
        this.a = this;
    }
    new F1();
    const v4 = new F1();
    v4.hasOwnProperty(v4);
    1.0 >> 1.0;
    function f11() {
        return Int8Array;
    }
    f11.call();
    function f13(a14, a15, a16) {
        a14 - a14;
        -a14;
        a16.e = a16;
        function f19() {
        }
        for (let i = 0; i < 5; i++) {
            for (let v20 = 0; v20 < 5; v20++) {
                f19();
            }
        }
        return f13;
    }
    const v22 = f13(1.2155165826049186e+308, 1.2155165826049186e+308, Int8Array);
    const t28 = f13(1.0, 1.0, f11);
    t28(v22, F1, v4);
    f13(1.0, 1.0, f11);
    function f26() {
    }
} catch(e27) {
}
