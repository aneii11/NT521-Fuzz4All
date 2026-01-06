function* f0(a1, a2) {
    return a2;
}
f0(f0, f0);
f0.prototype = f0;
