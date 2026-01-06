function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    try { new v4(); } catch (e) {}
    const v8 = new Proxy(this, {});
    v8.length;
    v8.e = v8;
}
new F0(F0, F0, F0);
