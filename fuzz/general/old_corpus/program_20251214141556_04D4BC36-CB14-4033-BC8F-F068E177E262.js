function f1() {
    return f1;
}
const v3 = WebAssembly.Exception;
try { new v3(WebAssembly); } catch (e) {}
const t5 = WebAssembly.Suspending;
const v6 = new t5(f1);
const t7 = v6.constructor;
new t7(WeakMap);
