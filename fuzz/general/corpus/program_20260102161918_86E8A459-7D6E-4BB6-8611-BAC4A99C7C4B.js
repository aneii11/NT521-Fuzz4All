function F0() {
    if (!new.target) { throw 'must be called with new'; }
    this.b = -4;
}
const v3 = new F0();
const v4 = [v3,v3,v3];
function f5(a6) {
    return a6;
}
new Worker(f5, { arguments: v4, type: "function" });
