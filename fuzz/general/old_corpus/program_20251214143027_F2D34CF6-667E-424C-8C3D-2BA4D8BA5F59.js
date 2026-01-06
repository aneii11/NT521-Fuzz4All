const v1 = `
    const v3 = new Int8Array(3687);
    for (const v4 of v3) {
        const v5 = [129];
        function f6(a7, a8, a9) {
            const v11 = %ShareObject(arguments);
        }
        f6();
        f6(v5);
        const t7 = "d";
        t7[4294967295] **= -710.1500415729689;
    }
`;
eval(v1);
