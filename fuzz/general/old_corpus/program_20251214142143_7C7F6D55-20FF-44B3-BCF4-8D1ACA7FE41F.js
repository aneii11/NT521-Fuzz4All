function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function f3(a4) {
    function f6(a7) {
        const v9 = {
            __proto__: F0,
            ...this,
            get c() {
                return f6;
            },
        };
        return F0;
    }
    this.onmessage = f6;
    return parseFloat;
}
new Worker(f3, { type: "function" });
const v14 = %WasmArray();
gc.length = gc;
gc();
