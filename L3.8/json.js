// Sample JS object
let myCar = {
  make: "Honda",                // an object literal consists of zero or more key:value pairs
  model: "Civic",               // here the fields (keys) are make, model, year, and owner
  'year': 2005,
  "owner": {                    // here the value of owner is another object!
    name: "Mr. Abcd Wxyz"
  }
}
// Converting JS object to JSON string
var json = JSON.stringify(myCar);
console.log(json);              // prints JSON formatted string at the console