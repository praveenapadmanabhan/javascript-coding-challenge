function largestNumber(arr){
var largest = arr[0];
for(var i= 0; i<=arr.length-1; i++){
if( arr[i] > largest){
largest= arr[i];
}}
return largest = `${largest} is the largest number in ${arr}`;
}
console.log(largestNumber([10,20,25,50]));

console.log(Math.max(190,209,215,50));
// Math.max() is a function.
//so we can't use square bracket as for the array.

