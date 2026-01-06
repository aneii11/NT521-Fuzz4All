function F0(a2) {
    if (!new.target) { throw 'must be called with new'; }
}
const t3 = F0.__proto__;
t3();
