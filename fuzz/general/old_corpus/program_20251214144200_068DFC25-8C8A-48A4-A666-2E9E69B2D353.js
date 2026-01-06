const v0 = -Infinity;
function f1() {
    const v3 = this.onmessage;
    async function* f4(a5, a6, a7) {
        yield* [this,await v3,v0,a5];
        return this;
    }
    return f4(f1, v3, f4);
}
new Worker(f1, { type: "function" });
