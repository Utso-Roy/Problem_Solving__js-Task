function findNumber(f) {
    const findNumber = f
    let filterNumber = findNumber.filter(n => n % 2 == 0)
    return filterNumber
    
}

let result = findNumber([1, 2, 3, 4, 5, 6])
console.log(result)