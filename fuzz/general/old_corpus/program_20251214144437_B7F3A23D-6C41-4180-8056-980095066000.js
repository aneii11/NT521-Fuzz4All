function F1(a3, a4, a5, a6) {
    if (!new.target) { throw 'must be called with new'; }
    for (let i = 0; i < 5; i++) {
        const v8 = %GetHoleNaN();
        function f9() {
            return v8;
        }
        new Worker(f9, { type: "function" });
        a5 <<= 0;
        let [] = "2147483649";
        try {
        } catch(e14) {
        }
        let v15 = 0;
        for (let i = 0; i < 25; i++) {
            function f16(a17, a18, a19) {
                [v15];
                [0,a3,f16];
                return F1;
            }
            f16(f16, a3);
            v15++;
        }
    }
}
new F1();
