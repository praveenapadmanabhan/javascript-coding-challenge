// check if a string is palindrome.

function ispalindrome(str){
var palindrome = "";
var isMatch =true;
for(var i= 0; i<=str.length/2; i++){
// BUG FIX: originally looped through the full string (i < str.length),
// which re-checked each pair twice (e.g. (2,3) and (3,2) are the same pair).
// This caused a later matching pair to overwrite isMatch back to true,
// hiding an earlier mismatch that was already found (e.g. "abxcba" was
// wrongly marked as a palindrome). Looping only to length/2 checks each
// pair exactly once and fixes this.

    if(str[i] !== str[str.length-1-i]){
      isMatch = false;  
      break;
      // Stop the loop immediately — once one mismatch is found, the string
       // is already proven not to be a palindrome, so checking the remaining
       // pairs would be wasted work (the answer won't change).
    }}   
  
if(isMatch){
    return `${palindrome} is  a palindrome`;
}
else{
    return `${palindrome} is not a palindrome`;
}
}
console.log(ispalindrome("MADAM"));
console.log(ispalindrome("elephant"));