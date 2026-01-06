for (let v0 = 0; v0 < 5; v0++) {
    function f1() {
        return v0;
    }
    new Worker(f1, { type: "function" });
}
