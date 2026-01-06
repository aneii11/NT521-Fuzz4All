const v0 = `
    function f1(a2, a3) {
        return a3;
    }
    new Worker(f1, { type: "function" });
`;
const v10 = eval(v0).terminateAndWait;
try { new v10(); } catch (e) {}
