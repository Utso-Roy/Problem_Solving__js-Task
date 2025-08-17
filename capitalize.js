function capitalizeWords(str) {
  const array = str.split(" ");

  const capitalized = array
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return capitalized;
}

const result = capitalizeWords("hello world");
console.log(result);
