const v0 = {};
const v1 = [10,-1917285618,-2125929454,2007129705,-65536,5];
function f2(a3) {
    function* f4(a5, a6, a7) {
        return a6;
    }
    f4(f4, v0, v0);
    return f2;
}
Object.defineProperty(v1, "b", { configurable: true, enumerable: true, set: f2 });
for (let i = 0; i < 250; i++) {
    v1.b = v0;
}
