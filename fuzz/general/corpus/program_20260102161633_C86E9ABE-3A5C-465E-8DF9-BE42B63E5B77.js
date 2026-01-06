const v1 = Symbol.iterator;
const v3 = {
    [v1]() {
    },
};
function F6(a8, a9, a10) {
    if (!new.target) { throw 'must be called with new'; }
    a10.h = a10;
}
new F6(Date, Float64Array, v3);
Object.getOwnPropertyDescriptors(v3);
