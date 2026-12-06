const fs = require("fs");

const text = fs.readFileSync("day01/input.txt", "utf8");

const clean = text.trim();

const lines = clean.split(/\r?\n/);

const numbers = lines.map(Number);

console.log(numbers.length);

const counts = new Map();



for (const id of numbers) { 
    
    counts.set(id, (counts.get(id) ?? 0) + 1);

 }

 console.log(counts.size);

 const pairs = [...counts];

const sorted = pairs.sort((a, b) => a[1] - b[1]);

const topThree = sorted.slice(0, 3);

const [first, second, third] = topThree;

console.log(first[0] * second[0] * third[0]);