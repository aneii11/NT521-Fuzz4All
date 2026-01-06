function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
const t3 = Array(5);
t3[9] = F0;
