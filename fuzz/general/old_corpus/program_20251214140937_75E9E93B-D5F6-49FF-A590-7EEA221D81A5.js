function F2(a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    a4--;
    a4 * a4;
    const v9 = this.constructor;
    try { v9.call(a4); } catch (e) {}
    try { new v9(-204800324, F2, a4); } catch (e) {}
}
new F2(10);
new F2(10);
