function f0() {
    new SharedArrayBuffer(16, { maxByteLength: f0 });
    return f0;
}
try { f0(); } catch (e) {}
