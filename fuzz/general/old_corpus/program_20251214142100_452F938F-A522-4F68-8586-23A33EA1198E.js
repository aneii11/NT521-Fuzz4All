for (let v1 = 0; v1 < 5; v1++) {
    new Int16Array(117, 117, v1);
    function F4(a6, ...a7) {
        if (!new.target) { throw 'must be called with new'; }
        const v8 = this.constructor;
        try { new v8(a7, F4, v8, v8); } catch (e) {}
    }
    class C10 extends F4 {
        #n(a12, a13) {
        }
    }
    new C10();
}
