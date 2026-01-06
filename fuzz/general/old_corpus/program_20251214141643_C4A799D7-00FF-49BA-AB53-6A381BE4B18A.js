const v3 = {
    [Symbol]() {
    },
};
function F4(a6, a7) {
    if (!new.target) { throw 'must be called with new'; }
    this.c = a7;
}
const v8 = new F4(1456512227n, v3);
const v10 = class extends v8.constructor {
}
new v10();
new F4();
