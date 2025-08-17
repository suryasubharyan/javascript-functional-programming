console.log('----01: Pure Functions----');

// Pure function: same input => same output, no side effects
function add(a, b){
    return a + b;
}
console.log(add(2,3));

// Impure function: depends on external state and mutates it
let counter = 0;
function incrementImpure(){
    counter +=1;
    return counter;
}

console.log(incrementImpure());
console.log(incrementImpure());