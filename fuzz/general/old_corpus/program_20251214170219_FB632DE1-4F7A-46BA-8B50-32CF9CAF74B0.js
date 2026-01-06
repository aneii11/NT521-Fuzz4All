function F0(a2, a3, ...a4) {
    if (!new.target) { throw 'must be called with new'; }
    const v7 = new Int16Array(3832);
    for (let v8 of v7) {
        v8++;
        const v10 = v8 / v8;
        v10 >>> v10;
    }
}
new F0(F0, F0, F0, F0, F0, F0, F0);
