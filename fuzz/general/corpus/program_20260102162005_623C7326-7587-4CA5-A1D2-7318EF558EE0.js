let v0 = null;
v0--;
function f3() {
    return v0;
}
const v6 = new Proxy(BigUint64Array, { set: f3 });
v6.h = v6;
