const fs = require("fs");

const program = fs.readFileSync("day02/input.txt", "utf8").trim();

console.log(program.length);

const INDEX = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

const hand = [0, 0, 0, 0, 0, 0]

let position = 0;

let total = 0;

for (const colour of program) {
    const slot = INDEX[colour];
    hand[slot]++;
}

console.log(hand);

for (let i = 0; i < program.length; i++) {

    let target;

    for (let d = 6; d >= 1; d--){
        const candidate = (position + d) % 6;
        if (hand[candidate] > 0) {
            target = candidate;
            break;
        }
    }

    let distance = ((target - position) + 6) % 6;

    if (distance === 0){
        distance += 6;
    }

    total += distance;

    position = target;

    hand[target]--;

}

console.log(total);