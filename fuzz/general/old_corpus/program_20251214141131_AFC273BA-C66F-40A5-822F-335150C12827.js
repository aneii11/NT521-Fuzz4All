function f1(a2) {
    return this;
}
with (this) {
    f1();
}
