let o = {x:1}; let p = Object.create(o); p.y = 2; Object.setPrototypeOf(p, null);
