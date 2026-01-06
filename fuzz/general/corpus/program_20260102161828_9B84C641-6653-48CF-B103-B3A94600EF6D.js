try {
    function F0(a2, a3, a4, ...a5) {
        if (!new.target) { throw 'must be called with new'; }
    }
    [0.39597028815965285,-929847.0746972951,2.0,-1000000000.0,-256.6247942308562,-5.0,3.0,-9.965888410675915e+307,1000000000.0];
    const v9 = new Int8Array(3687);
    for (const v10 of v9) {
        F0 >>> v10;
    }
    function f13() {
        return 3687;
    }
    function f14(a15) {
        try { new Float32Array(227); } catch (e) {}
    }
    Object.defineProperty(Uint8Array, "e", { configurable: true, enumerable: true, get: f13, set: f14 });
    new Int16Array(3832);
    const v22 = Uint8Array.e;
    v22 << v22;
} catch(e24) {
}
