function f1(a2, a3) {
    function F5(a7, a8) {
        if (!new.target) { throw 'must be called with new'; }
        const v9 = this.constructor;
        const v10 = %GetHoleNaN();
        try { new v9(); } catch (e) {}
    }
    new F5();
    new F5();
}
new Worker(f1, { type: "function" });
function F18(a20, a21) {
    if (!new.target) { throw 'must be called with new'; }
    this.constructor;
}
new F18();
