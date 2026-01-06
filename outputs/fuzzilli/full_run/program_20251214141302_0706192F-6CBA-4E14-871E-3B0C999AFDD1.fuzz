function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function f2() {
    return f2;
}
function F3(a5) {
    if (!new.target) { throw 'must be called with new'; }
    this.f = F0;
}
const v6 = new F3();
Object.defineProperty(v6, "f", { set: f2 });
