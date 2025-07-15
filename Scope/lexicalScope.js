function outer() {
  let outervariable = "Outer";
  function inner() {
    console.log(outervariable); // Access to the variablefrom the parent function
  }
  return inner;
}
const nestedFunction = outer();
nestedFunction(); // Prints "Outer"
