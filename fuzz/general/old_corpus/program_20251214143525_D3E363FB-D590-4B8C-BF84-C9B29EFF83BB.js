function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(); } catch (e) {}
    for (let v8 = 0; v8 < 5; v8++) {
        parseInt(v8, v8);
    }
    this.h = a3;
}
const v11 = new F0(F0, F0, F0, F0);
const v12 = new F0(F0, v11, v11, F0);
v12.h = v12;
new F0(v12, v11, v11, v12);
