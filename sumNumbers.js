function sum(s) {
    const array = s
    let sum = array.reduce((a, b) => a + b)
    return sum

    
}
let result = sum([1, 2, 3, 4])
console.log(result)