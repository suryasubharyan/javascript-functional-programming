console.log("09: avoiding side effects");

// Impure function: that logs and mutates
let state ={ count: 0};

function incrementAndLog() {
    state.count += 1; // mutates state
    console.log(`Count is now: ${state.count}`); // side effect
    return state.count;
}

console.log(incrementAndLog()); // Count is now: 1
console.log(incrementAndLog()); // Count is now: 2


// Pure alternative: return new state, don't mutate external
function pureIncrementAndLog(state) {
    return { ...currentState, count: currentState.count + 1 };
}
const initial = {count: 0};
const next = pureIncrementAndLog(initial);
console.log(`initial`, initial); // { count: 0 }
console.log(`next`, next); // { count: 1 }



// Seperating side effects: isolate I/O at boundaries
function fetchDataMock() {
     return Promise.resolve([1,2,3]);
}

// Pure transformation used after I/O
function sumArray(arr){
    return arr.reduce((acc, n) => acc + n, 0);
}

fetchDataMock()
    .then(data => {
        const sum = sumArray(data);
        console.log(`Sum of data: ${sum}`); // Sum of data: 6
    })
    .catch(err => {
        console.error('Error fetching data:', err);
    });