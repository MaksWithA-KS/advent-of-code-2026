const fs = require("fs");

const program = fs.readFileSync("day02/input.txt", "utf8").trim();

console.log(program.length);

const INDEX = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

let position = 0;

let total = 0;

for (const colour of program) {

    const target = INDEX[colour];

    let distance = ((target - position) + 6) % 6;

    if (distance === 0){
        distance += 6;
    }

    total += distance;

    position = target;

}

console.log(total);