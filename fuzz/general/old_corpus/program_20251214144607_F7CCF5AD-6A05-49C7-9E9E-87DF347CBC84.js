const v0 = [-10,9007199254740992];
const v1 = [];
function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    function f8() {
        return v0;
    }
    function f9(a10) {
        return a10;
    }
    Object.defineProperty(a5, "valueOf", { configurable: true, enumerable: true, get: f8, set: f9 });
    a7[0] = a7;
}
new F2(v0, v1, v0, v1);
new F2(v1, v1, v0, v1);
