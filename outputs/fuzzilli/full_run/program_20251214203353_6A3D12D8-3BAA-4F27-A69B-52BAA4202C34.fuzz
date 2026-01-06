function F2(a4, a5, ...a6) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = this.constructor;
    try { new v7("n", Uint8ClampedArray); } catch (e) {}
    const v9 = this.constructor;
    v9.prototype = v9;
}
const v10 = new F2("n", "n", Uint8ClampedArray, "n", Uint8ClampedArray, F2, "n");
const v11 = v10.constructor;
new v11("n", Uint8ClampedArray, v11, "n", F2);
