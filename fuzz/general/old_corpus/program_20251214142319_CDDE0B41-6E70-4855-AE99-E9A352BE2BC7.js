const v1 = [8];
function f2(a3, a4, a5) {
    'use strict';
    for (let [v6,v7] of v1) {
    }
    return a3;
}
try { f2(v1, v1, f2); } catch (e) {}
