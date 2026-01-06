switch (4096) {
    case Array:
        break;
    default:
        break;
}
const v3 = gc();
try {
const t0 = "Long enough 1-byte string";
t0(Array, v3);
} catch (e) {}
gc(Array);
gc(Array);
