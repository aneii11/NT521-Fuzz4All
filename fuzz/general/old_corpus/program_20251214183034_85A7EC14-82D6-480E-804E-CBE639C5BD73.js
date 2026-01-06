function f0() {
}
const v1 = [f0,f0,f0,f0,f0];
const v4 = new Proxy(v1, { set: f0 });
try { v4.splice(v4, Proxy, v1, f0, Proxy); } catch (e) {}
