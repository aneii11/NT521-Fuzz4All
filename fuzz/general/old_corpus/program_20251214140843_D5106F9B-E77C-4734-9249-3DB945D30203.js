function F1(a3, a4) {
    if (!new.target) { throw 'must be called with new'; }
}
const v5 = `
    const v7 = [0.39597028815965285,-929847.0746972951,2.0,-1000000000.0,-256.6247942308562,-5.0,3.0,-9.965888410675915e+307,1000000000.0];
    const v10 = new Int8Array(3687);
    for (const v11 of v10) {
        const v12 = [129];
        function f13(a14, a15, a16) {
            const v18 = %ShareObject(arguments);
        }
        f13();
        const v20 = f13(v12, v12, v12);
        with (v7) {
            v7[1000] = 3687;
            const v21 = delete F1?.g;
            [268435456,f13,v21,v21,v20];
            const v23 = {};
            const t17 = "d";
            t17[4294967295] **= -710.1500415729689;
            const v26 = { f: v11 };
            v26.h = v26;
        }
    }
    [];
    const v28 = { type: "function" };
`;
eval(v5);
