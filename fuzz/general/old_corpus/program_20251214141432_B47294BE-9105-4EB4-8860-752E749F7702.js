function F2(a4, a5, a6, ...a7) {
    if (!new.target) { throw 'must be called with new'; }
    a6.prototype = a6;
}
new F2(Int8Array, -35490, F2);
Object.entries(F2);
