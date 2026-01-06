function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    %SetAllocationTimeout(-1, 13);
    try { Uint8Array(13, buffer); } catch (e) {}
}
new F0();
const v9 = new F0();
const t7 = v9.constructor;
new t7();
[65536,-16,-11,-1024,176234170,9007199254740991,1863546944,9007199254740991];
