const v1 = Symbol.iterator;
function f2(a3) {
    return a3;
}
const v6 = [v1];
new Worker(f2, { arguments: v6, type: "function" });
