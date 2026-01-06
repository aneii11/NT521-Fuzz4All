function f2(a3) {
    const v4 = [-478.3067811382273,-1.7976931348623157e+308];
    const v6 = Symbol.iterator;
    const v18 = {
        [v6]() {
            let v8 = 10;
            const v17 = {
                next() {
                    v8--;
                    v4["map"](Date);
                    const v15 = v8 == 0;
                    return { done: v15 };
                },
            };
            return v17;
        },
    };
    const v19 = /KN/isvm;
    const v20 = {};
    for (let i = 0; i < 10; i++) {
        v19.test(v20, ...v18);
    }
}
Object.defineProperty(Map, "d", { enumerable: true, set: f2 });
function F23(a25, a26, a27, a28) {
    if (!new.target) { throw 'must be called with new'; }
    Map.d = Int16Array;
}
new F23();
new F23();
