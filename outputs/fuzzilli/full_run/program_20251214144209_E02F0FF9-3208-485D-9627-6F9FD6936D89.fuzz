function F2(a4, a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    this.b = a6;
}
const v8 = new F2(4, 1073741825, 4);
new F2(1073741825, 4, 1073741825);
try { v8.__proto__ = v8; } catch (e) {}
