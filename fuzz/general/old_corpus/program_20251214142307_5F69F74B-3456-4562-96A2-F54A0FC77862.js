Int8Array.toJSON = 10;
function f2(a3) {
    return a3;
}
const v6 = [Int8Array];
new Worker(f2, { arguments: v6, type: "function" });
