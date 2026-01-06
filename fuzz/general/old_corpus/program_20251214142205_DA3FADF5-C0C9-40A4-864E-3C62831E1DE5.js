function f0() {
}
const v2 = Symbol.iterator;
const v11 = {
    [v2]() {
        let v4 = 10;
        const v10 = {
            next() {
                v4--;
                const v8 = v4 == 0;
                return { done: v8, value: v4 };
            },
        };
        return v10;
    },
};
const v12 = [f0,v11];
const v14 = Symbol.iterator;
const v23 = {
    [v14]() {
        let v16 = 10;
        const v22 = {
            next() {
                v16--;
                const v20 = v16 == 0;
                return { done: v20, value: v16 };
            },
        };
        return v22;
    },
};
function f25() {
    return f0;
}
function f28() {
    return f0;
}
function F29(a31, a32, a33) {
    if (!new.target) { throw 'must be called with new'; }
    this.h = a32;
    this.f = v12;
    this.a = 608072325;
}
const v34 = new F29(-1000000000000.0, v23, 10);
const v35 = new F29(v11, -1000000000000.0, 1024);
new F29(v23, v35, 1024);
const v38 = 1024 ? "bigint" : "bigint";
const v39 = v38 + v38;
try { v34.n(v35, v39); } catch (e) {}
for (const v41 of "bigint") {
}
/F{12,3b?/dm;
