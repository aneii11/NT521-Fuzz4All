function F1(a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v5 = (37789n).constructor;
    try { new v5(); } catch (e) {}
}
new F1(37789n, 37789n, F1, 37789n, 37789n);
const v10 = new Uint8Array(255);
v10.indexOf(255);
