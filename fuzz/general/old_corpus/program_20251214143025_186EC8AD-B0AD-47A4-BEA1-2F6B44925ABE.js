try {
    function f1(a2, a3) {
    }
    function F7(a9, a10) {
        if (!new.target) { throw 'must be called with new'; }
        const v11 = this?.constructor;
        let v12;
        try { v12 = new v11(this, Promise); } catch (e) {}
        const v19 = {
            valueOf() {
                const v18 = {
                    c: v12,
                    [this](a15, a16, ...a17) {
                        return a10;
                    },
                };
                Object.defineProperty(a9, 4096, { writable: true, configurable: true, get: Date, set: f1 });
            },
        };
        a9 >>> a9;
        try { a10.d = a10; } catch (e) {}
    }
    let v21;
    try { v21 = new F7(12, Uint8Array); } catch (e) {}
    try { new F7(12, v21); } catch (e) {}
} catch(e23) {
}
