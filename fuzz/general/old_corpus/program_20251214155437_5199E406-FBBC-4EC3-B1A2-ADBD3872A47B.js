function f1() {
    return "function";
}
const v2 = f1.constructor;
try { v2("function"); } catch (e) {}
