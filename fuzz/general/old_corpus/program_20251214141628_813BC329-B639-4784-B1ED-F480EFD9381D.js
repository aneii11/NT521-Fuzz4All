function f0() {
    function f2(a3) {
        let v4 = 0;
        v4 & 7;
        return v4++;
    }
    this.onmessage = f2;
    return this;
}
const v11 = new Worker(f0, { type: "function" });
try { v11.constructor(); } catch (e) {}
