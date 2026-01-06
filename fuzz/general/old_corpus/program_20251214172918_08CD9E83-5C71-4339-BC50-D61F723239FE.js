function f0() {
    return f0;
}
const v4 = new Worker(f0, { type: "function" });
const v5 = v4.postMessage;
try { v5.call(v5, v4, "function", "function", v5); } catch (e) {}
