function f0() {
    return f0;
}
const t3 = WebAssembly.Suspending;
const v3 = new t3(f0);
const v4 = v3.constructor;
try { new v4(); } catch (e) {}
