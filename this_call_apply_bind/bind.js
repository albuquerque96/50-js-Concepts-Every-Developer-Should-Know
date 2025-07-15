function greet(name) {
    console.log(`Hello, ${name}! My name is ${this.name}`);
}

const person = { name: "John" };
greetPerson = greet.bind(person);
greetPerson('Maria')//Prints: "Hello. Maria! My name is John"