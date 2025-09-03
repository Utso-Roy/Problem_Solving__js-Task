const products = [
    { model: 'samsung', price: 20000, colour: 'blue' }, 
    { model: 'Nokia', price: 30000, colour: 'whait' }, 
    { model: 'Walton', price: 40000, colour: 'blue' }, 
    { model: 'Iphon', price: 60000, colour: 'orrange' }, 
    

]
  
console.log(products.filter(product => product.colour == 'blue'))

//specive vabe ekta properties ber kore nie asar jonne use kora hoy
console.log(products.find(product => product.price == 40000))  

products.forEach( (element,index) => {
    console.log (index ,element)
   
    
})


const add = [2, 0, 45, 0, 5, 1, 4, 5];

const sum = add.reduce((acc, num) => {
    return acc + num;
}, 0); // Initial value should be 0

console.log(sum);

