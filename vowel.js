function vowelFound(p) {
  let vowels = "aeiou";  
  let count = p
    .toLowerCase()
    .split("")
    .filter(char => vowels.includes(char)).length;  

  return count;
}

console.log(vowelFound("programming")); 
