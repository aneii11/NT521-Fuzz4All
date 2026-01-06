function f0() {
    return f0;
}
const v3 = { type: "function" };
v3.b = v3;
const v4 = new Worker(f0, v3);
v4.terminateAndWait(Worker, v4, v4, f0);
