function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
}
const v4 = new F0();
function F5(...a7) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = this.constructor;
    try { new v8(); } catch (e) {}
    const v10 = `
        v4.valueOf = this;
        let v11 = 0;
        for (let i = 0; i < 5; i++) {
            v11++;
        }
        function f13(a14, a15, a16, ...a17) {
            return a15;
        }
        f13.length;
    `;
    eval(v10);
}
new F5();
