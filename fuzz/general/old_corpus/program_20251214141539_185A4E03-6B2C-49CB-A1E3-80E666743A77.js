function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = this.constructor;
    try { new v5(this, F1); } catch (e) {}
    a4--;
}
new F1(F1);
new F1();
new WeakMap();
[49498.204182516085,-462701.16055073787,0.15787685106900806,-152663.83109609643,-3.0,-4.0,-1.0,2.0,-5.0,1000000000.0];
