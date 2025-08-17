console.log('----06: Function Composition----');

// simple compose: f(g(x))
const compose = (f, g) => (x) => f(g(x));

const add1 = (x) => x + 1;
const square = (x) => x * x;

const addThenSquare = compose(square, add1);
console.log(addThenSquare(2)); // (2 + 1) ^ 2 = 9


// More general compose for N functions (right-to-left)
const composeMany = (...fns) => (x) => 
    fns.reduceRight((acc, fn) => fn(acc), x);

const result = composeMany(square, add1, Math.abs)(-3); 
    // square(add1(Math.abs(-3))) => square(4) => 16
console.log(result); // 16


// pipe left-to-right
const pipe = (...fns) => (x) => 
    fns.reduce((acc, fn) => fn(acc), x);
const pipeline = pipe(Math.abs, add1, square);
console.log(pipeline(-3)); // (|-3| + 1) ^ 2 = 16

