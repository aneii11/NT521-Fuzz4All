function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
}
const v4 = new F1(F1);
Object.defineProperty(v4, "toJSON", { writable: true, enumerable: true, value: true });
function f5(a6, a7, a8) {
    return a7;
}
const v11 = [v4];
new Worker(f5, { arguments: v11, type: "function" });
