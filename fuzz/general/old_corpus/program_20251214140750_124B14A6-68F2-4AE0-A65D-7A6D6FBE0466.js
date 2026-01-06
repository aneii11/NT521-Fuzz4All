const v0 = `
    const v1 = [0.39597028815965285,-929847.0746972951,2.0,-1000000000.0,-256.6247942308562,-5.0,3.0,-9.965888410675915e+307,1000000000.0];
    const v4 = new Int8Array(3687);
    for (const v5 of v4) {
        v5 / v5;
        const v7 = [129];
        function f8(a9, a10, a11) {
            const v13 = %ShareObject(arguments);
        }
        f8(v7);
        with (v1) {
            const v15 = {};
            v15.f = v15;
        }
    }
`;
eval(v0);
