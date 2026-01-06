function F0() {
    if (!new.target) { throw 'must be called with new'; }
    const v4 = new Uint32Array(4090);
    for (const v5 in v4) {
        ("o").codePointAt(4090);
    }
}
new F0();
