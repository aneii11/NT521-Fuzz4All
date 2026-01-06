function F0(a2, a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
    this.f = a4;
}
const v5 = new F0();
delete v5.f;
%SetAllocationTimeout(-1, 0);
