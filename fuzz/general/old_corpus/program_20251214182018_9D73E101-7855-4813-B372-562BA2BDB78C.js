function f1() {
    return f1;
}
class C3 extends Int8Array {
    static {
        try { f1(this, C3, ...C3); } catch (e) {}
    }
    [1024];
    static f;
}
