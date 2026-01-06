function* g(){ yield 1; yield* [2,3] } for (let x of g()) { x }
