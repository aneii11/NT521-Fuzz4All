function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new Float64Array(2408);
    for (const v5 of v4) {
        const v6 = v5 & v5;
        v6 / v6;
    }
}
new F0();
