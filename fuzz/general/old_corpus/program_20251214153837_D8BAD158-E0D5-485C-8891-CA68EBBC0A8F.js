function f0() {
    return f0;
}
const v3 = new SharedArrayBuffer();
try { v3.slice(f0, -1637856573n); } catch (e) {}
