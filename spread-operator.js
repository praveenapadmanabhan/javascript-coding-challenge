// 1. Copy an array (without changing the original)
const originalArray = [1, 2, 3];
const copiedArray = [...originalArray];
console.log(copiedArray); // Output: [1, 2, 3]

// 2. Combine multiple arrays
const a = [1, 2];
const b = [3, 4];
const combined = [...a, ...b];
console.log(combined); // Output: [1, 2, 3, 4]

// 3. Add items while copying (instead of .push())
const array = [1, 2, 3];
const newArray = [...array, 4, 5];
console.log(newArray); // Output: [1, 2, 3, 4, 5]

// 4. Convert a Set (or other iterable) into an array
const mySet = new Set([1, 2, 2, 3, 4, 3]);
const Array = [...mySet];
console.log(Array); // Output: [1, 2, 3, 4]

// 5. Pass array elements as separate function arguments
const nums = [190, 209, 215, 50];
console.log(Math.max(...nums)); // Output: 215

// 6. Copy or merge objects (same idea, different container)
const user = { name: "Praveena", age: 25 };
const updateUser = { ...user, age: 24 };
console.log(updateUser); // Output: { name: "Praveena", age: 24 }

// 7. Split a string into individual characters
const str = "Hello";
const chars = [...str];
console.log(chars); // Output: ['H', 'e', 'l', 'l', 'o']