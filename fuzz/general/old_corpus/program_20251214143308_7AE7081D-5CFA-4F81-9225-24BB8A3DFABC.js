function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v3 = new Int8Array(this);
    Object.freeze(v3);
}
new F0();
new F0();
