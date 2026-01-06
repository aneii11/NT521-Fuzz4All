function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    try { new v4(); } catch (e) {}
    for (let v6 = 0; v6 < 75; v6++) {
    }
    const v9 = new Date();
    v9.setFullYear(v4);
}
new F0(F0);
