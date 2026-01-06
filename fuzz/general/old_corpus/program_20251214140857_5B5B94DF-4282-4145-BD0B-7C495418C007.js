function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    function f6(a7) {
        return F0;
    }
    Object.defineProperty(this, "b", { enumerable: true, get: a4, set: f6 });
    this.b = a2;
}
for (let v8 = 0; v8 < 50; v8++) {
    new F0();
}
