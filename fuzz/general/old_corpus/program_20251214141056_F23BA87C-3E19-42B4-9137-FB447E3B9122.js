function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 5; i++) {
        function f7() {
            return f7;
        }
        new Worker(f7, { type: "function" });
        a4 <<= 0;
        for (let i = 0; i < 25; i++) {
            function f12(a13, a14, a15) {
                return f12;
            }
        }
    }
}
new F0();
