function F0() {
    if (!new.target) { throw 'must be called with new'; }
    String.prototype.toLocaleUpperCase();
}
new F0();
