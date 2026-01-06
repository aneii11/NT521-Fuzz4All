function f1() {
    Object.getOwnPropertyDescriptors();
    return Object;
}
BigInt64Array.toString = f1;
const v5 = (1).constructor;
try { v5(BigInt64Array); } catch (e) {}
