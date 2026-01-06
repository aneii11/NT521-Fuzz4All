function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    try { new this(42, a3); } catch (e) {}
    let v6 = a3 >>> a3;
    v6--;
    a4++;
}
const v9 = new F1(42, 42);
new F1(v9, 42);
Math.cos(2147483647);
