function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 100; i++) {
        function f6(a7, a8, a9) {
            ([a8])[0];
            return f6;
        }
        f6();
    }
}
new F0(F0, F0, F0, F0);
