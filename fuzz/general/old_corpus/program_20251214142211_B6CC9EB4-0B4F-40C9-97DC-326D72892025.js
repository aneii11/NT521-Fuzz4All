function f1() {
}
function f3(a4, a5) {
    new a4();
}
const v8 = new Promise(f3);
v8.then(f1, Date);
function F11() {
    if (!new.target) { throw 'must be called with new'; }
}
function f13(a14, a15) {
    gc();
}
F11[Symbol.toPrimitive] = f13;
const v19 = [];
function f20() {
}
Object.defineProperty(v19, F11, { set: f20 });
