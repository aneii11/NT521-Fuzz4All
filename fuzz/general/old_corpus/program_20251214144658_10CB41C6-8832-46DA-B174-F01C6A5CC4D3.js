function F2(a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
}
const v6 = `
    const v8 = [0.39597028815965285,-929847.0746972951,2.0,-1000000000.0,-256.6247942308562,-5.0,3.0,-9.965888410675915e+307,1000000000.0];
    const v11 = new Int8Array(3687);
    for (const v12 of v11) {
        const v13 = [129];
        function f14(a15, a16, a17) {
            const v19 = %ShareObject(arguments);
            const t10 = Array(4);
            t10[182] = -2.2250738585072014e-308;
        }
        f14();
        const v25 = f14(v13, v13, v13);
        with (v8) {
            v8[1000] = 3687;
            const v26 = delete F2.g;
            [268435456,f14,v26,v26,v25];
            const t18 = "d";
            t18[4294967295] **= -710.1500415729689;
        }
    }
    [];
    const v31 = { type: "function" };
`;
eval(v6);
