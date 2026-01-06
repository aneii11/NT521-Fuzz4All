function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    try { this.__defineGetter__(a6, 256); } catch (e) {}
}
new F1();
const v9 = {};
const v10 = [-1963225677,536870887,-9223372036854775807,268435440,-1,2,-4096,51081,5478];
v9.constructor.freeze(v10);
