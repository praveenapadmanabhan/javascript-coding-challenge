// 5. Flatten a nested array (e.g., [1,[2,[3,4]],5] → [1,2,3,4,5]) — do it recursively
function flatten(arr) {
    let result = [];
    for(let i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])){
            let flattened = flatten(arr[i]);
            result = [...result, ...flattened];
        } else {
            result = [...result, arr[i]];
        }
    }
    return result;
}
console.log(flatten([1,[2,[3,4]],5]));
