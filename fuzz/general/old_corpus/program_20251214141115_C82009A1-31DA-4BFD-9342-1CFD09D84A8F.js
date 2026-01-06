const v3 = [-1024,-1024,-1000000000.0 + -1000000000.0];
const v6 = new Uint16Array(176);
for (const v7 of v6) {
    let v8 = v7 - v7;
    for (let v9 of v3) {
        const v10 = v9++;
        const v11 = v10 << v10;
        try { SharedArrayBuffer.apply(v8, v9, v11); } catch (e) {}
    }
    v8--;
}
