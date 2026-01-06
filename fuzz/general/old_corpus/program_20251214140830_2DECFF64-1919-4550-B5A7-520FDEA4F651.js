function F3(a5, a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    a7 ** a7;
    const v9 = this.constructor;
    try { new v9(); } catch (e) {}
}
new F3(2147483647, 127, Int16Array);
new F3();
