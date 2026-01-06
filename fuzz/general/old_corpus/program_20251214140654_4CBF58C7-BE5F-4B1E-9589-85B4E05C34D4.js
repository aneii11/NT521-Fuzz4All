function f0() {
    return f0;
}
for (let v1 = 0; v1 < 10; v1++) {
    f0();
}
const v8 = {
    [f0](a4, a5, a6, a7) {
    },
};
