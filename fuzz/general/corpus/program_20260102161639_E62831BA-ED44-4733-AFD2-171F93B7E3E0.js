function f0() {
    return f0;
}
const v1 = f0.prototype;
function f2(a3, a4, a5) {
    function f7(a8) {
        a8 &&= a8;
        return a5;
    }
    this.onmessage = f7;
    return this;
}
const v11 = [v1];
new Worker(f2, { arguments: v11, type: "function" });
