try {
    const v6 = `
        function F7(a9, a10) {
            if (!new.target) { throw 'must be called with new'; }
        }
        const v11 = new F7();
        new F7(4096, v11);
    `;
    eval(v6);
} catch(e15) {
}
