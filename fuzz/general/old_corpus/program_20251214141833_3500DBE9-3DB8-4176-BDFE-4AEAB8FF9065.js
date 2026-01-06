function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    this.h = a3;
}
const v5 = new F1("NFKC");
function f6(a7) {
    function f9(a10) {
        const v11 = %ShareObject(a10);
    }
    this.onmessage = f9;
    return a7;
}
const v14 = [v5];
new Worker(f6, { arguments: v14, type: "function" });
