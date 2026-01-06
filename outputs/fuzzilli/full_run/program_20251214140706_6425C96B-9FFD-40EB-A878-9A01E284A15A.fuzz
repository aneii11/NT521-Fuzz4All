const v1 = `
    function F2(a4, a5) {
        if (!new.target) { throw 'must be called with new'; }
    }
    const v6 = new F2(v1, F2);
    new F2(4096, v6);
`;
eval(v1);
