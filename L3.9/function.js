// let num1 = parseInt(document.getElementById("num1").value);
// let num2 = parseInt(document.getElementById("num2").value);

function sum(x, y) { 
    return x + y;
 }
 sum(2, 3);
 console.log(sum(5, 7));
 console.log(sum(90, 20));
// document.getElementById("result").innerHTML = sum(num1, num2);

function functionName() {
    return "Hello World!";
}
console.log(functionName());

const myFunction = function(firstname) {
    return "Hello, " + firstname + "!";
}
console.log(myFunction("Alice"));

const myArrowFunction = (firstname) => {
    return "Hello, " + firstname + "!";
}
console.log(myArrowFunction("Bob"));

const myfunction3 = (firstname) => "Hello, " + firstname + "!";
console.log(myfunction3("Charlie"));

const myfunction4 = firstname => "Hello, " + firstname + "!";
console.log(myfunction4("Benedict"));

const addTwoNumbers = (a, b) => a + b;
console.log(addTwoNumbers(10, 20));

function aPlusBSquared(a, b)
{
  function square(n)
  {
    return n * n;
  }
  function squareSum(a, b)
  {
    return square(a) + square(b) + 2 * a * b;
  }
  return squareSum(a, b);
}

console.log(aPlusBSquared(2, 3));     // prints '25'
