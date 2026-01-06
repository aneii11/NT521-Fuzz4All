const v1 = %GetHoleNaN();
function f2() {
    function f4(a5) {
        return delete this[2147483648];
    }
    this.onmessage = f4;
    const v7 = class extends Array {
        static get b() {
            return v1;
        }
    }
    return f2;
}
new Worker(f2, { type: "function" });
