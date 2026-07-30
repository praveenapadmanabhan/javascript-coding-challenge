// Remove duplicates from an array 
// (try 2 ways: Set and manual loop)
//1. manual loop
function removeDuplicates(arr){
var array = [arr[0]];
for(i=1; i<arr.length; i++){
if(array.includes(arr[i]) == false){
    array.push(arr[i]);}
}
return array;
}
console.log(removeDuplicates([10,20,15,34,20]));

// 2. Set
function removeusingSet(arr){
    var mySet = new Set(arr);
   return Array.from(mySet);
   // return [...mySet];
}
console.log(removeusingSet([10,20,15,34,20]));

//Array.from(mySet)   // explicit, reads clearly as "make an array from this"
//[...mySet]           // more compact, common in modern code