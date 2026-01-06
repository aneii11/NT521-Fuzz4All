function F0(a2, a3) {
    if (!new.target) { throw 'must be called with new'; }
    let v4;
    try { v4 = new this(); } catch (e) {}
    ~v4;
}
new F0();
new F0();
