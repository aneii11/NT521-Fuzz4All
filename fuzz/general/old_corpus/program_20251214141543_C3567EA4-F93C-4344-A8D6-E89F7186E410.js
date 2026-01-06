const v0 = [-1000000000.0,-181.95326179859887,-9.397130112709219e+307];
const v3 = new Uint16Array(176);
for (const v4 of v3) {
    const v5 = /Q/sum;
    v5.toJSON = v0;
    function F6(a8) {
        if (!new.target) { throw 'must be called with new'; }
        function f9() {
            return this;
        }
        function f10(a11) {
            return v4;
        }
        Object.defineProperty(this, "toJSON", { get: f9, set: f10 });
    }
    new F6(v5);
    new F6();
}
