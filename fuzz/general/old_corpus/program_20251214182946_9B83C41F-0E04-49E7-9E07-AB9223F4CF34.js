function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 5; i++) {
        function f6() {
            return a2;
        }
        new Worker(f6, { type: "function" });
    }
}
new F0();
