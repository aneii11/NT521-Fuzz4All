function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
function F3(a5, a6, a7, a8) {
    if (!new.target) { throw 'must be called with new'; }
    a8.prototype = a8;
    a7.b = a7;
    a8.constructor;
}
new F3(-65535n, F0, F0, F0);
