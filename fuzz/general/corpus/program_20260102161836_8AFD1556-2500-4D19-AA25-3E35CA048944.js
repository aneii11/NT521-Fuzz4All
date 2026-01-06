function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    a3--;
    this.c = a3;
}
const v6 = new F1(2);
new F1();
const v8 = [v6,v6];
const v9 = [];
function f10(a11, a12, a13, a14) {
    a11.name = a11;
    try {
        a11.unshift(v8);
    } catch(e16) {
    }
    let v17;
    try { v17 = f10(v9); } catch (e) {}
    return v17;
}
f10(v6);
new Promise(f10);
