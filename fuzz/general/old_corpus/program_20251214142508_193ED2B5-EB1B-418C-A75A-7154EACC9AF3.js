function f1() {
    return f1;
}
const v4 = new Int8Array(3687);
for (const v5 of v4) {
    Reflect.construct(f1, [3687,3687,3687], Int16Array);
}
