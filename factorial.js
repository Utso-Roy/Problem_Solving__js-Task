function factorial(n) {
  if (n < 0) {
    return "Invalid Input Number";
  }

  if (n == 0 || n == 1) {
    return 1;
  }
  const total = n * factorial(n - 1);
  return total;
}
const result = factorial(5);
console.log(result);
