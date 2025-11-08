   //asynchronous JS model

   console.log("Start");
   setTimeout(() => console.log("Timeout 0"), 0);
   Promise.resolve().then(() => console.log("Microtask 1"));
   console.log("End");
   
   //Start, End, Microtask 1, Timeout 0;
   
   console.log(1);
   queueMicrotask(() => console.log(2));
   console.log(3);
   setTimeout(() => console.log(4));
   Promise.resolve().then(() => console.log(5));
   
   //1,3,2,5,4
   
   setTimeout(() => console.log("A"), 0);
   Promise.resolve().then(() => console.log("B"));
   console.log("C");
   // C, B, A
   
   Promise.resolve().then(() => console.log("P1"));
   Promise.resolve().then(() => console.log("P2"));
   console.log("S");
   
   //S, P1, P2
   
   console.log("X");
   setTimeout(() => {
     console.log("Y");
     Promise.resolve().then(() => console.log("Z"));
   }, 0);

   //X, Y, Z


   for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 1);
    for (var i = 0; i < 3; i++) {
      setTimeout(() => console.log(i), 0);
    }
  }

  //???????????-4,4,4,4

  console.log("M1");
queueMicrotask(() => {
  console.log("M2");
  queueMicrotask(() => console.log("M3"));
});
console.log("M4");

//M1, M4,M2, M3


console.log("Start");
setTimeout(() => console.log("Timeout 0"), 0);
Promise.resolve().then(() => console.log("Microtask 1"));
console.log("End");

//start, end, Microtask 1; Timeout 0;


setTimeout(() => console.log("T1"), 0);
Promise.resolve().then(() => {
  console.log("P1");
  Promise.resolve().then(() => console.log("P2"));
});
console.log("S");

//S, P1, P2, T1

(async () => {
    console.log("X");
    await Promise.resolve().then(() => console.log("Y"));
    console.log("Z");
  })();
  console.log("W");

  //X, W, Y, Z

  for (let i = 0; i < 2; i++) {
    setTimeout(() => console.log("T", i), 0);
    Promise.resolve().then(() => console.log("M", i));
  }

  //M 0, M  1, T 0, T 1

  const p = Promise.resolve("done");
p.then(v => {
  console.log("first", v);
  return "next";
}).then(v => console.log("second", v));
console.log("sync");

//sync first done second next

async function foo(){
    console.log("foo start");
    await null;
    console.log("foo end");
  }
  console.log("script");
  foo();
  console.log("after");
  
  // script, foo start, after, foo end


  new Promise(r => { console.log("start"); r(); })
.then(() => { console.log("then1"); return Promise.resolve("X"); })
.then(console.log);
console.log("sync");

// start, sync, then1, X,  

Promise.reject("err")
  .catch(e => { console.log("catch", e); return Promise.resolve("ok"); })
  .then(console.log);

  // catch err, ok

  const p = Promise.resolve("first"); // p value--->first
const q = p.then(v => v + " second");  // q value ---->first second
p.then(console.log); //ashxatec p-i ahamr---->first
q.then(console.log);   //ashxatec q-i hamamr----> first second

//  first, first second

Promise.resolve()
  .then(() => console.log("1"))
  .then(() => { throw "boom"; })
  .catch(e => console.log("caught", e))
  .then(() => console.log("2"));

  //1 caught boom 2

  console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => {
  console.log(3);
  setTimeout(() => console.log(4), 0);
});
console.log(5);

//1, 5, 3, , 2,4 

setTimeout(() => {
    console.log("T");
    Promise.resolve().then(() => console.log("M inside T"));
  }, 0);
  Promise.resolve().then(() => console.log("M outside"));
  console.log("S");

  // S, M Outside, T, M inside T

  for (let i = 0; i < 2; i++) {
    setTimeout(() => console.log("A", i), 0);
    Promise.resolve().then(() => console.log("B", i));
  }

  
//B 0, B 1, A 0, A 1

const p = new Promise(r => {
    console.log("P body");
    r();
  });
  p.then(() => console.log("P then"));
  console.log("after P");

  //P body, after P, P then

  let x = 0;
setTimeout(() => x = 1, 0);
Promise.resolve().then(() => console.log(x));
console.log("done");

//done, 0,

const a = Promise.resolve("A");
const b = Promise.resolve("B");
Promise.all([a, b]).then(v => console.log(v.join("")));
console.log("C");

//C, AB



Promise.race([
    new Promise(r => setTimeout(() => r("slow"), 50)),
    Promise.resolve("fast")
  ]).then(console.log);

//fast, arajin katarvace miangamic veradardznum e el chi spasum,

  let done = false;
const p = new Promise(r => setTimeout(() => { done = true; r("ok"); }, 0));
console.log(done);
p.then(() => console.log(done));

//false true


async function seq(){
    for (const v of [1,2]) {
      await Promise.resolve(v).then(console.log);
    }
  }
  seq();
  console.log("end");

  //end, 1,2,


  const results = [];
[1,2,3].forEach(async n => {
  results.push(await Promise.resolve(n));
});
setTimeout(() => console.log(results), 0);

//[1,2,3]


(async () => {
    try {
      await Promise.reject("X");
    } catch (e) {
      console.log("C", e);
    }
    console.log("done");
  })();
  

  //  C X done       await-e ksharunaki henc promise-i merjvi kam lucvi

  (async () => {
    try {
      return await Promise.reject("R");
    } catch (e) {
      console.log("caught", e);
    }
    console.log("after");
  })();

//cought R; after               


(async () => {
    console.log("A");
    await Promise.resolve().then(() => { throw "B"; });
    console.log("C");
  })().catch(e => console.log("D", e));

  //A, D B


Promise.resolve("A")
.finally(() => console.log("F"))
.then(v => console.log(v));

// F A