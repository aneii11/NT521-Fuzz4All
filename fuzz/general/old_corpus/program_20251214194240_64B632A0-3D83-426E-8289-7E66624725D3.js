function f0() {
    function f1(a2, a3, a4) {
        new Float32Array(127);
        new Float32Array(1024);
        return 1024;
    }
    const v12 = { type: "function" };
    new Worker(f1, v12);
    return v12;
}
class C14 extends f0 {
}
const v15 = new C14();
const t13 = v15.constructor;
new t13();
