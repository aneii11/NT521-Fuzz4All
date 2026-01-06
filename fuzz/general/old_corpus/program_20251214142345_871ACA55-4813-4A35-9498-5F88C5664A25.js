const v2 = [-3007,-2147483648,-1];
const v3 = ["is","is","is"];
function F4(a6, a7, a8, a9) {
    if (!new.target) { throw 'must be called with new'; }
    const v10 = this.constructor;
    try { new v10(this, a6, a8); } catch (e) {}
    a8.slice("is");
}
const v13 = new F4("is", v3, v2);
new F4(890.1899207715903, v2, v3);
const v16 = new Date();
const t11 = Intl.DateTimeFormat;
const v19 = t11();
try { v19.formatRangeToParts(v16, v13); } catch (e) {}
