// Define an interface for a User
interface User {
  firstName: string;
  lastName: string;
}

// A class to generate greetings
class Greeter {
  constructor(private user: User) {}

  greet(): string {
    return `Hello, ${this.user.firstName} ${this.user.lastName}!`;
  }
}

// Create a user object
const user: User = {
  firstName: 'John',
  lastName: 'Doe'
};

// Create an instance of Greeter
const greeter = new Greeter(user);

// Call the greet method and print the result
console.log(greeter.greet());
