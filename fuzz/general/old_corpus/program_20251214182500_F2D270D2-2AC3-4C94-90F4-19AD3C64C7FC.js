function f2() {
    return Set;
}
Int16Array.toString = f2;
try { SuppressedError(Int16Array, SuppressedError, Int16Array); } catch (e) {}
