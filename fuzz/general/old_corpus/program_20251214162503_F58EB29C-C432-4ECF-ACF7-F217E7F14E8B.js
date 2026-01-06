for (let i = 0; i < 100; i++) {
    class C0 {
    }
    const v1 = `
        16n * 16n;
    `;
    const v4 = v1.substring(C0);
    let v5;
    try { v5 = v4(); } catch (e) {}
    const v6 = v4.at;
    try { v6(v5, v5, v6); } catch (e) {}
    const v9 = eval(v1);
    const v10 = v9 >> v9;
    v10 === v10;
}
