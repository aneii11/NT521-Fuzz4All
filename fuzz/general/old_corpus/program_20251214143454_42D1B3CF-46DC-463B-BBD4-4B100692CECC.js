try {
    function F1(a3, a4) {
        if (!new.target) { throw 'must be called with new'; }
        const v5 = this?.constructor;
        try { new v5(this, this); } catch (e) {}
        a4 >> a4;
    }
    let v8;
    try { v8 = new F1(); } catch (e) {}
    let v9;
    try { v9 = new F1(v8, F1); } catch (e) {}
    const v10 = v9?.constructor;
    let v13;
    try { v13 = new v10(); } catch (e) {}
    try { gc(); } catch (e) {}
    function f30(a31, a32, a33) {
        function f35(a36) {
            return a32;
        }
        function f37() {
            return f37;
        }
        try { f37.toString(1268, 0, f37, 27, f37); } catch (e) {}
        try { this.onmessage = f35; } catch (e) {}
        try {
        } catch(e39) {
            function f40() {
            }
        }
        Object?.a;
        Object?.prototype;
        let v44;
        try { v44 = v8["set"](v13); } catch (e) {}
        try { a31(v44, F1); } catch (e) {}
        return Object;
    }
} catch(e54) {
}
