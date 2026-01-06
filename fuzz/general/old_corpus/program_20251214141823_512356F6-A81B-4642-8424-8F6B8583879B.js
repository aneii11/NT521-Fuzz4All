function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
    %SetAllocationTimeout(-1, -9007199254740990);
}
new F0(F0);
