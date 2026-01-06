function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
}
function F6(...a8) {
    if (!new.target) { throw 'must be called with new'; }
    const v9 = this.constructor;
    try { new v9(v9, F6, v9, this); } catch (e) {}
    const v11 = `
        F0.valueOf = this;
    `;
    eval(v11);
}
new F6();
