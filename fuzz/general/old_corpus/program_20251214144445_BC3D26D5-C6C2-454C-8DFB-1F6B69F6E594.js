function f1(a2, a3, a4, a5) {
    ("toString").search(a4);
    try { f1(); } catch (e) {}
    return a4;
}
new Promise(f1);
