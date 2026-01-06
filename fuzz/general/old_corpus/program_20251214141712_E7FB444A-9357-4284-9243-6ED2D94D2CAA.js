function f0() {
    return f0;
}
const v1 = [1465481982,-4];
v1[1] = v1;
f0.__proto__ = v1;
for (let i = 0; i < 5; i++) {
    v1.shift();
}
