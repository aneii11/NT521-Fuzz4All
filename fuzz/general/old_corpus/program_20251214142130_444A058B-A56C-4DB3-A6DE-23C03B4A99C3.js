const v2 = new Date();
v2.valueOf = Array;
function f3(a4, a5) {
    return v2;
}
const v8 = [v2];
new Worker(f3, { arguments: v8, type: "function" });
