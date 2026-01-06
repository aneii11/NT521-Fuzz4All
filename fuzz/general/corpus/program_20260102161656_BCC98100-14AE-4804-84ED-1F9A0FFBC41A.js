const v0 = [1073741823];
function f2() {
    return v0;
}
const v4 = new FinalizationRegistry(f2);
v4.register(v0, Proxy, Map);
Reflect.construct(f2, [f2,f2], Map);
