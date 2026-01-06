function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
class C2 extends F0 {
    b;
}
new C2();
%SetAllocationTimeout(-1, 6);
