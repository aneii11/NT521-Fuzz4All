function F5(a7, a8, a9, ...a10) {
    if (!new.target) { throw 'must be called with new'; }
    a7 + a7;
    try { new a8(a8); } catch (e) {}
    try { a10.findLast(a8); } catch (e) {}
    a7 << a7;
    try { new this(false, Int8Array); } catch (e) {}
}
new F5(257, Array);
new F5(1318, 1318);
