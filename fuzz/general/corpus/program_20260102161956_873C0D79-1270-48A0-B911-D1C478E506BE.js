function f1() {
    return 4.371080078882329;
}
const v4 = new Int32Array(1);
v4.toString = f1;
v4[0] = v4;
