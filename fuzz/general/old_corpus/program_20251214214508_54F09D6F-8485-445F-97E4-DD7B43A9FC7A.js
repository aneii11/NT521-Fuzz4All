function F0(a2, ...a3) {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = this.constructor;
    let v5;
    try { v5 = new v4(); } catch (e) {}
    for (let v6 = 0; v6 < 5; v6++) {
        for (const v7 in a3) {
        }
        eval(v5);
    }
}
new F0();
