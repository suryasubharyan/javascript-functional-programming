console.log('----07: Currying & Partial Application----');

// Manual currying
function add(a) {
    return function(b) {
        return a + b;
    }
}
console.log(add(2)(3)); // 5

// Generic curry helper (for binary functions)
function curry2(fn){
    return function(a) {
        return function(b) {
            return fn(a, b);
        }       
}
}

const sum = (a, b) => a + b;
const curriedSum = curry2(sum);
console.log(curriedSum(2)(3)); // 5


// Partial application example
function partial(fn, ...present){
     return function(...rest){
        return fn(...present, ...rest);
     }
}
function greet(greeting, name){
    return `${greeting}, ${name}!`;
}

const greetHello = partial(greet, 'Hello');
console.log(greetHello('Alice')); // Hello, Alice!