function f0() {
    return f0;
}
try { Intl.supportedValuesOf(f0); } catch (e) {}
