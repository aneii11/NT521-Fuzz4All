function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v6 = this.constructor;
    try { new v6(); } catch (e) {}
    a5.prototype = a5;
}
try { new F2(9223372036854775807, null); } catch (e) {}
