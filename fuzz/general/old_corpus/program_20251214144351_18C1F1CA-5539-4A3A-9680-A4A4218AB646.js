function f2(a3, a4, a5, a6) {
    throw a4;
    return f2;
}
try { f2(3, -14); } catch (e) {}
