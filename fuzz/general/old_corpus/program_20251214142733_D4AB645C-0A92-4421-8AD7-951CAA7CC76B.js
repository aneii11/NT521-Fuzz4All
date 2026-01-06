function f1() {
    return f1;
}
try { new f1(f1, Int32Array, true, 3, "Long enoµgh 2-byte string", ...true); } catch (e) {}
