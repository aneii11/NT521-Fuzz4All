const v2 = new Int8Array(128);
const v7 = new Float32Array(9);
const v10 = new Int32Array(6);
function f11() {
    return Int8Array;
}
for (const v12 in v7) {
    const v14 = [f11,v12];
    Reflect.apply(v10.reduce, v2, v14);
}
const v17 = %ShareObject(v10);
function f18(a19, a20, a21) {
    function f23(a24) {
        for (const v25 in this) {
        }
    }
    this.onmessage = f23;
    function f27() {
        return a21;
    }
    new WeakMap();
    delete v7[Int32Array];
}
const v34 = [f18,f11,v7];
new Worker(f18, { arguments: v34, type: "function" });
