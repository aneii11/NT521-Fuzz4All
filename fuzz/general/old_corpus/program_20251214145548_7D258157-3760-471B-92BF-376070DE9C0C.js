function F0(...a2) {
    if (!new.target) { throw 'must be called with new'; }
    this.e = a2;
}
const v3 = new F0();
v3.g = F0;
const v4 = new F0(F0, F0);
v4[Symbol] = v3;
v4.e = v4;
