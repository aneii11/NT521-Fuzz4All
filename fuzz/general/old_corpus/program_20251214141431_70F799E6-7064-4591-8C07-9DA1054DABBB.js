function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const v4 = new Int16Array(1000);
v4.includes(F0);
String.prototype.normalize();
