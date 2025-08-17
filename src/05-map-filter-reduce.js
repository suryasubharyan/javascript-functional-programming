console.log('---05: Map, Filter, Reduce----');

const numbers = [1,2,3,4,5];

// map: transform
const squares = numbers.map((n) => n*n);
console.log(squares); // [1, 4, 9, 16, 25]




// filter: select
const evens = numbers.filter((n) => n % 2 === 0);
console.log(evens); // [2, 4]

// reduce: accumulate(sum)
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log('sum', sum);

// combine: map->fliter->reduce in a pipeline

const pipelineResult = numbers
    .map((n) => n * 2)
    .filter((n) => n % 2 === 1)
    .reduce((acc, n) => acc + n, 0);

    console.log('pipelineResult', pipelineResult); // 12 (2, 6, 10 -> 2 + 6 + 10 = 18)
