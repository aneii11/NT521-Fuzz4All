function F0(...a2) {
    if (!new.target) { throw 'must be called with new'; }
    const v3 = `
        function f4(a5, a6) {
        }
        new Worker(f4, { type: "function" });
    `;
    eval(v3);
}
new F0();
