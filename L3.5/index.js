// do { 
//  console.log(i)
//  i++
//} while (i<50);

let myarray = []
myarray.push("Hello")
myarray.push("1")

let ary = [1, 2, 3, "ABC", "EFG", true, {email:"me@example.com"}, [30, 50, 60]]
console.log(ary[7]) // [30, 50, 60]
console.log(ary[7][1]) // 50
console.log(ary.length) // 8

for(let i = 0; i<ary.length-1; i++) {
    console.log(ary[i])
}

let thisArray = [1, 5, 6, 7, 11, 3, "Benedict", "Hello", true, false, {email:"b.vencer444@gmail.com"}]
console.log(thisArray[10]) // {email:"b.vencer444@gmail.com"}

let flowers = ["Lavender", "Rose", "Tulip", "Daisy", "Orchids"];
// ['Lavender', 'Rose', 'Tulip', 'Daisy', 'Orchids']
let last = flowers.pop();
console.log(last);      // prints 'Orchids'
let userName = prompt("Please enter your name: "); 