function f0(a1, a2, a3) {
    for (const v4 in a3) {
    }
    return a3;
}
for (let v5 = 0; v5 < 100; v5++) {
    f0(v5, v5, f0);
}
