class C1 extends Array {
}
const v2 = new C1();
function f3() {
    return f3;
}
function f4(a5) {
    return a5;
}
Object.defineProperty(v2, 1, { configurable: true, get: f3, set: f4 });
v2.concat();
