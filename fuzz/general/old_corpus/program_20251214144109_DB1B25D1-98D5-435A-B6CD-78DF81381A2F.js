const v1 = Symbol.iterator;
function F3(a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    -a6;
}
const v8 = new F3();
const v9 = v8.constructor;
try { new v9(-7.358666704846208e+307, v1); } catch (e) {}
