async function* f0(...a1) {
    const v2 = await f0;
    let v3;
    try { v3 = new v2(); } catch (e) {}
    yield* [v3];
    return f0;
}
f0(f0, f0, f0, f0).next();
