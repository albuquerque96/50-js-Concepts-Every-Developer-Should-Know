import { createPerson } from "./factories.mjs";

const person1 = createPerson("John", 30);
person1.greet();// Prints "Hello, I'm John and I'm 30 years old."