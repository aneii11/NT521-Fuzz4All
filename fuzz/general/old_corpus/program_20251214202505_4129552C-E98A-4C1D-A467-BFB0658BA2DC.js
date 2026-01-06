function f2() {
    return f2;
}
const v8 = class extends f2 {
    static #n(a10, a11, a12, a13) {
        a10.#n();
    }
}
