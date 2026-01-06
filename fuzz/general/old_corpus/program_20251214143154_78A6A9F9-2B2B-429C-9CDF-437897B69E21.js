for (let i = 0; i < 100; i++) {
    class C0 {
    }
    const v1 = `
        let v2 = 16n;
        v2--;
    `;
    eval(v1);
}
