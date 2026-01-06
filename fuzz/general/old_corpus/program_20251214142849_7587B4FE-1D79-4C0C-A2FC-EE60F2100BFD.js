function F0(a2, a3, a4, a5) {
    if (!new.target) { throw 'must be called with new'; }
    const v8 = `
        const v10 = new Int8Array(3687);
        for (const v11 of v10) {
        }
        new Proxy(Date, {});
    `;
    eval(v8);
}
new F0();
