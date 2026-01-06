function f0() {
    return f0;
}
const v4 = new Worker(f0, { type: "function" });
try { v4.postMessage(); } catch (e) {}
