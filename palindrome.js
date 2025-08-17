function palindrome(p) {
  let convertStr = p.toLowerCase().split("");
  let firstIndex = convertStr[0];
  let lastIndex = convertStr[convertStr.length - 1];
  if (firstIndex === lastIndex) {
    return true;
  } else {
    return false;
  }
}

const result = palindrome("madam");
console.log(result);
