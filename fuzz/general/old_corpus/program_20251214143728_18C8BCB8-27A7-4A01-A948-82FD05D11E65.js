const v0 = [];
function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
    a3.reduceRight = a3;
}
const v4 = new F1(v0);
const v5 = new F1(v0);
function f6() {
    return v4;
}
function f7(a8) {
    return a8;
}
Object.defineProperty(v5, "reduceRight", { configurable: true, enumerable: true, get: f6, set: f7 });
const v9 = new F1(v0);
v9.constructor = f6;
new F1(v4);
