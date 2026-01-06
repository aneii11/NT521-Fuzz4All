function f0() {
    function f1(a2) {
        return f1;
    }
    return Worker(f1, { type: "function" });
}
try { f0(); } catch (e) {}
