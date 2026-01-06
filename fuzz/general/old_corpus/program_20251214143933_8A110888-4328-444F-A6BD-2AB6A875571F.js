function f2(a3, a4) {
    'use strict';
    const t2 = "p";
    t2[65535] &= 117;
    return "p";
}
try { f2(117, 117); } catch (e) {}
