console.log('----08: Recursion----');

// Recursion: function calls itself to solve a problem

// Factorial using recursion
function factorial(n) {
    if(n < 0 ) throw new Error('Negative input not allowed');
    if(n === 0 || n === 1) return 1; // Base case
    return n * factorial(n - 1); // Recursive case
}
console.log(factorial(5)); // 120


// Fibonacci using recursion
function fibonacci(n) {
    if(n < 0) throw new Error('Negative input not allowed');
    if( n== 0) return 0;
    if(n == 1) return 1;
    return fibonacci(n-1) + fibonacci(n-2);
}
console.log(fibonacci(6)); // 8


// Tail recursion example
function factorial(n){
    let acc = 1;
    for(let i = 2; i <= n; i++) {
        acc *= i;
    }   
    return acc;
}
console.log(factorial(5)); // 120