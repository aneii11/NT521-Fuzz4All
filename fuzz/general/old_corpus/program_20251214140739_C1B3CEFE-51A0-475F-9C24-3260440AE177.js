function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(a6, F3); } catch (e) {}
    a5 + a5;
}
new F3(11, -2113934370n);
new F3(4, 4);
Uint32Array.from(11).reverse();
