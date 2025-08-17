console.log('---02: Immutability----');

// Arrays

const arr = [1,2,3];

// mutating (bad from functional progamming because it changes the original value)
const mutated = arr;
mutated.push(4);
console.log(arr); // arr changed



// Immutable approach 
const arr2 = [1,2,3];
// using spread operator to create a new array
const newArr = [...arr, 4]
console.log(arr2); // arr2 unchanged
console.log(newArr); // newArr is a new array with the added value



// Objects 

const user = {name: 'Alice', age: 25};

// mutating 
const mutatedUser = user;
mutatedUser.age = 26;
console.log(user); // user changed

// Immutable approach
const user2 = {name: 'Bob', age: 30};
const updatedUser = {...user2, age: 31};
console.log(user2); // user2 unchanged
console.log(updatedUser); // updatedUser is a new object with the updated age




// Deep copy simple example (for nested objects)
const nestedObj = {a: 1, b: {c: 2}};

// shallow copy (not enough for nested objects)
const shallowCopy = {...nestedObj};
shallowCopy.b.c = 3;
console.log(nestedObj); // nestedObj.b.c changed

// deep copy using JSON methods (not suitable for functions or undefined)
const deepCopy = JSON.parse(JSON.stringify(nestedObj));
deepCopy.b.c = 5;
console.log(nestedObj); // nestedObj.b.c unchanged
console.log(deepCopy); // deepCopy.b.c is 5
