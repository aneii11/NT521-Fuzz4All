function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
}
function f6(a7, a8) {
    return a7;
}
F0.constructor = f6;
Object.create(Uint8ClampedArray, F0);
