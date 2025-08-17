console.log('----04. Higher-Order Functions----');

// Higher-Order Function: takes a function as an argument or returns a function

// HOF that returns a function
function multiplier(factor) {
    return function(x) {
        return x*factor;
    }
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));


// HOF that takes a function as an argument
function map(arr, fn) {
    const out = [];
    for(let i = 0; i < arr.length; i++) {
        out.push(fn(arr[i], i , arr));
    }
    return out;
}
const nums = [1,2,3];
console.log(map(nums, function(x) {
    return x * 2;
})); // [2, 4, 6]