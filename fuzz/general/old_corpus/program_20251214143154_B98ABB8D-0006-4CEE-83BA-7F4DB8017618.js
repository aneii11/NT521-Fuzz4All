0 < 5;
const v5 = `
    const v8 = new Int8Array(3687);
    for (const v9 of v8) {
        const v10 = [129];
        function f11(a12, a13, a14) {
            const v16 = %ShareObject(arguments);
        }
        f11(v10, v10);
        const t8 = "d";
        t8[4294967295] **= -710.1500415729689;
    }
`;
eval(v5);
