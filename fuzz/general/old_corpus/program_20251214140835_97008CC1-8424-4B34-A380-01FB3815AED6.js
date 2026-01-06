function f0() {
    return f0;
}
const v4 = new Worker(f0, { type: "function" });
const v5 = v4.terminate;
try { new v5(); } catch (e) {}
