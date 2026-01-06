const v0 = /7/is;
function f1(a2, a3) {
    return a2;
}
const v6 = String.prototype.toLowerCase;
const v7 = v6.call(f1);
v6.toString = String;
v6.call(v6).toLocaleUpperCase(v0, v0, v7);
