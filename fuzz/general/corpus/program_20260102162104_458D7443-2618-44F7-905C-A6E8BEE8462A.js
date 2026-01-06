let v0 = 0;
while ((() => {
        for (let i = 0; i < 25; i++) {
            function F1() {
                if (!new.target) { throw 'must be called with new'; }
            }
            try { F1.call(); } catch (e) {}
        }
        return v0 < 2;
    })()) {
    v0++;
}
