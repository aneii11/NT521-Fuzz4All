const v1 = new Uint8ClampedArray();
function f2(a3, a4, a5) {
    return a5;
}
const v8 = [v1];
new Worker(f2, { arguments: v8, type: "function" });
