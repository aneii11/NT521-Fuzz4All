const v0 = {};
let v3 = Array();
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
}
function f8(a9, a10, a11, a12) {
    'use strict';
    let v13;
    try { v13 = new a9(...a12, a10); } catch (e) {}
    [a11,v3,a11,...v3] = v13;
    return a11;
}
try { f8(v0, F4, 5, v3); } catch (e) {}
