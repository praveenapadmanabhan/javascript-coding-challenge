//an accumulator is a variable that "collects" or "builds up" a result across multiple steps of a loop, instead of being reset each time.
//Think of it like a running total — it starts at some initial value, and each loop iteration adds to it (or changes it) a little, until you have your final answer.

//Simple example: summing numbers

let total = 0; // this is the accumulator — starts empty/zero

for (let i = 0; i < 5; i++) {
  total += i; // each loop, we ADD to what's already there
}

console.log(total); // 10 (0+1+2+3+4)