const v0 = /[eInt]/ug;
function F1(a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
    const t3 = v0.constructor;
    new t3(a3);
}
new F1(v0);
