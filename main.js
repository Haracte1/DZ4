const arr = [6, 7, 8, 9, 10];
arr.push(1);
console.log(arr)

arr.shift();
console.log(arr);

const numbers = arr.filter(num => num % 2 === 0);
console.log(numbers)

const even = arr.map(num => num * 5);
console.log(even)

const sum = arr.reduce((prev, curr) => {
    return prev + curr
}, 0);
const average = sum / arr.length;
console.log(sum, average)

arr.sort((a, b) => a - b);
console.log(arr)

let celebrities = [
    { name: "The Weekend", age: 35, role: "singer" },
    { name: "Jason Statham", age: 58, role: "actor" },
    { name: "Scott Adkins", age: 49, role: "actor" },
    { name: "Kendall Jenner", age: 30, role: "model" },
    { name: "Kim Taehyung", age: 29, role: "singer" },
    { name: "Nurlan Saburov", age: 33, role: "comedian" },
    { name: "Millie Bonnie Brown", age: 21, role: "actress" },
    { name: "MrBeast", age: 27, role: "YouTuber" },
    { name: "Drake", age: 39, role: "rapper" },
    { name: "Playboi Carti", age: 30, role: "rapper" },
];

console.log(
    celebrities.map((element, index) => {
        return element.name;
    })
);

console.log(
    celebrities.map((element, index) => {
        return element.name + " is a " + element.role;
    })
);

let oldest = celebrities.reduce((prev, curr) => (curr.age > prev.age ? curr : prev));
console.log(oldest.name, "-", oldest.age);

let youngest = celebrities.reduce((prev, curr) => (curr.age < prev.age ? curr : prev));
console.log(youngest.name, "-", youngest.age);

let ageDifference = oldest.age - youngest.age;
console.log("age difference", ageDifference);

let kids = celebrities.some(c => c.age < 18);
console.log(kids);

let above = celebrities.filter(c => c.age > 20);
console.log("celebrities above 20:");
console.log(above.map(c => c.name + " - "));