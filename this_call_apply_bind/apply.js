function greet(name) {
    console.log(`Hello, ${name}! My name is ${this.name}`);
}

const person = { name: "John" };
greet.apply(person, ['Maria']);