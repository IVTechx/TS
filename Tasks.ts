// Task 1
// Create a TypeScript program that calculates the area of a rectangle using type annotations
function getArea<T>(length: number, height: number) {
    return (length * height);
}

let rectangleArea = getArea<number>(10, 3);
console.log("Area of rectangle = " + rectangleArea);


// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
function sum(...numbers: number[]) {
    const sum = numbers.reduce((sum, num) => sum + num, 0)
    return (sum);
}

console.log("Sum of Array - " + sum(12, 45, 60));

// Create an enum for days of the week and print the current day
enum Weekdays {
    Sunday = 0,
    Monday = 1,
    Tuesday = 2,
    Wednesday = 3,
    Thursday = 4,
    Friday = 5,
    Saturday = 6
}
const date = new Date();
let currentDay = Weekdays[date.getDay()];
console.log("Current day is " + currentDay)

//Task 2
// 1. 
// Create an interface Person with properties like name, age, and email.
// Implement this interface in a class Employee and add a method to display employee info
interface PersonInterface {
    name: string,
    age: number,
    email: string
}

class Employee implements PersonInterface {
    public name: string
    public age: number
    public email: string

    constructor(name: string, age: number, email: string) {
        this.name = name
        this.age = age
        this.email = email
    }
    displayInfo() {
        return (this.name + ' ' + this.age + ' ' + this.email);
    }
}

const emp = new Employee("John Doe", 30, "john.doe@example.com");
console.log("\nNew Employee - " + emp.displayInfo());

// 2. 
// Write a program that uses union types to handle different types of inputs (e.g., string or number)
// You will hava a handleInput function that will take both string and number input, do something based on input type
function handleInput(input: number | string) {
    if (typeof (input) === 'number')
        return input ** 2;
    else
        return (input.toUpperCase());
}

console.log("\nInput results: numbers are squared, strings are transformed to uppercase.");
console.log(`String: "Hello World" to ${handleInput("Hello World")}`);
console.log(`Number: 25 to ${handleInput(25)}`);

// 3. 
// Create an abstract class Shape with an abstract method calculateArea()
// Extend it with classes like Circle and Rectangle
// Implement calculateArea in child classes
abstract class Shape {
    abstract calculateArea(): number;
}

class Circle extends Shape {
    public radius: number;
    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    calculateArea(): number {
        return (Math.PI * this.radius * this.radius)
    }
}

class Rectangle extends Shape {
    length: number
    height: number

    constructor(length: number, height: number) {
        super();
        this.length = length;
        this.height = height
    }

    calculateArea(): number {
        return (this.length * this.height)
    }
}

const circle = new Circle(5);
console.log(`\nCircle Area: ${circle.calculateArea()}`);


const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
