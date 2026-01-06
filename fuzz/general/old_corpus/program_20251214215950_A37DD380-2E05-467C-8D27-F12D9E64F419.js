function F1() {
    if (!new.target) { throw 'must be called with new'; }
    const v3 = new Float64Array();
    function f4(a5) {
        const v6 = {};
        function F7(a9) {
            if (!new.target) { throw 'must be called with new'; }
            try {
                v6.setFullYear();
            } catch(e11) {
                e11.stack;
            }
        }
        new F7();
    }
    v3.valueOf = f4;
    v3[1183] = v3;
}
new F1();
