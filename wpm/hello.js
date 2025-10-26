// A class to generate greetings
var Greeter = /** @class */ (function () {
    function Greeter(user) {
        this.user = user;
    }
    Greeter.prototype.greet = function () {
        return "Hello, ".concat(this.user.firstName, " ").concat(this.user.lastName, "!");
    };
    return Greeter;
}());
// Create a user object
var user = {
    firstName: 'John',
    lastName: 'Doe'
};
// Create an instance of Greeter
var greeter = new Greeter(user);
// Call the greet method and print the result
console.log(greeter.greet());
