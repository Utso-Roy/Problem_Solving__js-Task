function duplicates(d) {
  let array = d;
  let duplicate = array.filter((a, i) => array.indexOf(a) === i);
  return duplicate;
}

let result = duplicates([1, 2, 2, 3, 4, 4]);
console.log(result);
