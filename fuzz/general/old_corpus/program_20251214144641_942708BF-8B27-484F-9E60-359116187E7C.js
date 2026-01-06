function F0() {
    if (!new.target) { throw 'must be called with new'; }
}
Reflect.construct(F0, [Reflect,Reflect,Reflect,Reflect], Proxy);
