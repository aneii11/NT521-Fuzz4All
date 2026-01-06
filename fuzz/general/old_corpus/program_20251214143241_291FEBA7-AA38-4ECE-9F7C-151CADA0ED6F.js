function f1(a2, a3, a4, a5) {
    'use strict';
    const t2 = "NFKD";
    delete t2.length;
    return f1;
}
try { f1("NFKD", "NFKD", "NFKD", f1); } catch (e) {}
