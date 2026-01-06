try {
    const v2 = new Uint16Array(176);
    for (const v3 of v2) {
        for (let i = 0; i < 10; i++) {
            const v6 = new Date();
            Date.prototype.setFullYear.call(v6, -9007199254740990);
        }
    }
} catch(e10) {
}
