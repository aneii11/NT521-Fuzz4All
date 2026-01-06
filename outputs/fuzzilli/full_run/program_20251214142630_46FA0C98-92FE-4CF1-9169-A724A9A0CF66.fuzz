function f1(a2) {
    return eval;
}
Reflect[Symbol.toPrimitive] = f1;
try { Reflect.deleteProperty(Reflect, Reflect); } catch (e) {}
