const v2 = new Uint8ClampedArray(3);
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    function f8() {
        return Date;
    }
    function f9(a10) {
        const v13 = new Uint16Array(2710);
        for (const v14 of v13) {
            v14 | v14;
            v14 instanceof Uint16Array;
        }
    }
    f9(3);
    Object.defineProperty(this, "constructor", { configurable: true, enumerable: true, get: f8, set: f9 });
    this.constructor.parse(v2);
}
new F4(Uint8ClampedArray, Date);
