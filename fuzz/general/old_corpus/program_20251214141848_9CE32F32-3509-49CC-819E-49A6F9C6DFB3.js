try {
    function F0() {
        if (!new.target) { throw 'must be called with new'; }
        function f2(a3) {
            f2 !== a3;
            try { f2.call(F0); } catch (e) {}
            return F0;
        }
        new Promise(f2);
    }
    new F0();
    new F0();
} catch(e10) {
}
