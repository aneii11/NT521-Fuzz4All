async function g(){ return await Promise.resolve(1) } g().then(()=>{});
