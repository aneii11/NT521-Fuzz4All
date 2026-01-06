function f0() {
}
new WeakSet();
new WeakMap();
new Uint16Array();
new BigInt64Array(512);
const v14 = class {
    static 1;
    static [WeakMap];
}
new v14();
new v14();
new v14();
gc({ execution: "sync", type: "major" });
