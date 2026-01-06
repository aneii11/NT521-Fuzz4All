try {
    function F0() {
        if (!new.target) { throw 'must be called with new'; }
    }
    F0 * 13;
    const v6 = new Int32Array(256);
    for (const v7 in v6) {
        try { v7(v7); } catch (e) {}
    }
} catch(e9) {
}
