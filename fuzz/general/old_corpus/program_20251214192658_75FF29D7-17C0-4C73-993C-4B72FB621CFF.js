function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    a3--;
    this.c = a3;
}
const v6 = new F1(2);
const v7 = new F1();
const v8 = [v7,v7,v7,v7,v7];
function f9(a10, a11, a12, a13) {
    try {
        const v14 = a10.unshift();
        v14 >>> v14;
    } catch(e16) {
    }
    try { f9(v8); } catch (e) {}
    return a10;
}
f9(v6);
new Promise(f9);
