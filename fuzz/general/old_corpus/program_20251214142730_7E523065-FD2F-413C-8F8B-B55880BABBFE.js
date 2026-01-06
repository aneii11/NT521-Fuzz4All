const v0 = {};
function F1(a3) {
    if (!new.target) { throw 'must be called with new'; }
    try {
        v0.setFullYear();
    } catch(e5) {
        e5.stack;
    }
}
const v7 = new F1(F1);
const v8 = v7.constructor;
new v8();
const v12 = new Uint16Array(2710);
let v14 = new Int16Array(v0, 2710, v8);
({"buffer":g,"byteOffset":v14,} = v14);
for (const v16 of v12) {
    const v17 = -v16;
    v17 > v17;
}
