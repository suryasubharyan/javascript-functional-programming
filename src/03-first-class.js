console.log('--- 03: First-Class Functions ---');

// Assign function to variable
const greet = function(name) {
    return `Hello, ${name}!`;
}

console.log(greet('Alice')); // Hello, Alice!



// Pass function as argument
function run(fn, value) {
    return fn(value);
}

console.log(run(greet, 'Bob')); // Hello, Bob!


// Return function from another function 
function makeGreeter(prefix){
    return function(name) {
        return `${prefix}, ${name}!`;
    }
}

const hi = makeGreeter('Hi');
console.log(hi('Charlie')); // Hi, Charlie!