// String

let myName: string = "Gopal";

// Number

let favNumber: number = 12;

console.log(favNumber);

// Boolean

let isTsHard: boolean = false;

console.log(isTsHard);

// Inferring

let varible = "Hitesh";
let isNumber = 34;
let isAvaliable = true;

// Error

// isAvaliable = 34
// isNumber = 'gleql'
// varible = true

// any

let color: any = "red";

// color();

color = 21;

color = true;

color = "romen";

// function

// Regular function

function AddOne(num: number) {
  return num + 1;
}

const result = AddOne(3);

console.log(result);

// Arrow function

const double = (x: number, y: number) => {
  return x * y;
};

const res = double(2, 12);

console.log(res);

// default parameter value

const login = (name: string = "Gopal") => {
  return `Hello ${name}`;
};

const resLogin = login();

console.log(resLogin);

// return annotations

//regular function
function double1(x: number): number {
  return x * x;
}

const double1res = double1(12);

console.log(double1res);

// arrow function

const doubl = (x: number): number => {
  const res = x + x;
  return res;
};

console.log(doubl(12));

// void

// regular function

function addName(name: string): void {
  console.log(`Hello ${name}`);
}

addName("Gopal");

// never

function throwError(msg: string): never {
  throw new Error(msg);
}

// Array

// [] notation
const numbers: number[] = [1, 3, 5];

//Array<type> notation

const names: Array<string> = ["rob", "john", "bob"];

// [][] notation

const nums: number[][] = [
  [1, 2, 3],
  [2, 43, 4],
];

// Objects

const users: {
  firstName: string;
  lastName: string;
  age: number;
} = {
  firstName: "Gopal",
  lastName: "patel",
  age: 23,
};

function userDetail(): { name: string; age: number; location: string } {
  return {
    name: "Huxn",
    age: 23,
    location: "China",
  };
}

type Person = {
  name: string;
  age: number;
};

function printPerson(person: Person) {
  console.log(`Name: ${person.name} and age is ${person.age}`);
}

// Optional property

type PersonDetail = {
  name: string;
  age?: number;
  location: string;
};

const personDetail: PersonDetail = {
  name: "Gopal",
  location: "miami",
};

function printPerson2(person: PersonDetail) {
  console.log(`Name: ${person.name} and location is ${person.location}`);
}

// readyonly property

type PersonDetail1 = {
  name: string;
  age?: number;
  readonly location: string;
};

const personDetail1: PersonDetail1 = {
  name: "Gopal",
  location: "miami",
};

// personDetail1.location = 'india'

// Intersection types

type UserInfo = {
  first: string;
  last: string;
  age: number;
};

type AccoutnDetails = {
  email: string;
  password: string;
};

type User = UserInfo & AccoutnDetails;

const Gopal: User = {
  first: "Gopal",
  last: "patel",
  age: 23,
  email: "gdev@gmail.com",
  password: "pass124",
};

// Union |

let password: string | number = "hepase";

let newUser: UserInfo | AccoutnDetails = {
  first: "user",
  last: "name",
  age: 21,
};

const items: (string | number)[] = ["rob", 3];

// literals type

let colorg: "red" | "green" | "blue";

colorg = "green";

//  Tuples

let myTuple: [string, number] = ["hello", 21];

// enum

enum WeatherConditions {
  Sunny = "sunny",
  Rainy = "rainy",
  Cloudy = "cloudy",
  Snowy = "snowy",
}

console.log(WeatherConditions.Snowy);

// OOP

class Persons {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    ((this.name = name), (this.age = age));
  }
}

const person = new Persons("john", 20);

console.log(person);

// Public
class Person1 {
  public first: string;
  public last: string;
  constructor(first: string, last: string) {
    this.first = first;
    this.last = last;
  }
}

const p1 = new Person1("Gopal", "patel");

console.log(p1.first);

// Private

class Person2 {
  private first: string;
  public last: string;
  constructor(first: string, last: string) {
    this.first = first;
    this.last = last;
  }
  getName(): string {
    return `${this.first} ${this.last}`;
  }
}

const p2 = new Person2("Gopal", "patel");

console.log(p2.getName());

// Protected

class Person3 {
  private first: string;
  public last: string;
  protected age: number;
  constructor(first: string, last: string, age: number) {
    this.first = first;
    this.last = last;
    this.age = age;
  }
  getName(): string {
    return `${this.first} ${this.last}`;
  }
}

const p3 = new Person3("Gopal", "patel", 23);

console.log(p3.getName());

// Interface

interface Computer {
  name: string;
  ram: number;
  hdd: number;
}

const ComputerExample: Computer = {
  name: "Intel i7",
  ram: 8,
  hdd: 1024,
};

interface Movie {
  readonly name: string;
  rating: number;
  genra?: string;
}

const movie1: Movie = {
  name: "Cristopher Columubs",
  rating: 4.5,
  genra: "Action",
};

// Interface with function

interface MathOpration {
  (x: number, y: number): number;
}

const add: MathOpration = (a, b) => {
  return a + b;
};

interface NewUser {
  firstName: string;
  lastName: string;
  age: number;
  sayHello(): void;
}

const robin: NewUser = {
  firstName: "Robin",
  lastName: "With Soul",
  age: 25,
  sayHello() {
    console.log("Hello There");
  },
};

const tony: NewUser = {
  firstName: "Tony",
  lastName: "With Soul",
  age: 24,
  sayHello() {
    console.log("What's Good");
  },
};

function greet(person: NewUser) {
  console.log(`Hello ${person.firstName} ${person.lastName}`);
  person.sayHello();
}

greet(robin);
greet(tony);

//  Generic function
function uniqueDataTypeFun<Type>(item: Type, defaultValue: Type): [Type, Type] {
  return [item, defaultValue];
}

const num = uniqueDataTypeFun<number>(1, 2);
const str = uniqueDataTypeFun<string>("John", "deo");
const bol = uniqueDataTypeFun<boolean>(true, false);

// Type narrowing

type myType = string | number;

function foloe(value: myType): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

foloe(12);
foloe("gopal");
