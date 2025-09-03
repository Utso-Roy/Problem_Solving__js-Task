function sum(a, callback) {
    return a + callback()

} 

function callback() {
   return 120+ 150
}
let result = sum(50, callback) 
 console.log (result)





//  function sum(a, callback) {
//     return a + callback(); // Calling callback inside the function
// }

// // Define the callback function correctly
// function callback() {
//     return 50 + 60; // Now it does not require parameters
// }

// // Pass the function reference, not the return value
// let result = sum(20, callback); 

// console.log(result); // Output: 130
