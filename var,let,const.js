if (true) {
  var x = 56;
}
console.log(x); // 56 — leaks outside the if-block! surprising

if (true) {
  let y = 56;
}
console.log(y); // ReferenceError: y is not defined — block-scoped, as expected
//---------------------------------------------------------------------------------------------------
// var only cares about function boundaries — it ignores { } blocks like if, for, while.
// let and const respect those blocks properly. This causes real bugs:
//---------------------------------------------------------------------------------------------------

/**************************************************************************** */
//The modern convention: use const by default,
//  use let only when you know you'll reassign the variable (like a loop counter),
//  and avoid var entirely in new code.
/**************************************************************************** */

//Quick rule of thumb going forward
/*---------------------------------*/
//const — default choice, for anything that won't be reassigned (most variables, actually)
//let — when you know the value will change (loop counters, accumulators)
//var — avoid entirely in new code (it still works, but only exists for backward compatibility with old JS)