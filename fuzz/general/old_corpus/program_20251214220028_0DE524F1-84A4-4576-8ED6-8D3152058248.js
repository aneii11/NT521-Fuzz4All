function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    function f4(a5, a6) {
        return a6;
    }
    const v10 = new Worker(f4, { type: "function" });
    v10.terminateAndWait();
    for (let i = 0; i < 25; i++) {
        class C12 {
        }
    }
}
const v13 = new F0();
new F0(F0, v13, F0);
new F0();
