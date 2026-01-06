function F1(a3, a4, ...a5) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(); } catch (e) {}
    a5.push(Int8Array);
}
new F1();
new F1();
