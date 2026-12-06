const fs = require("fs");

const forest = fs.readFileSync("day03/input.txt", "utf8").trim();

const grid = forest.split(/\r?\n/);

let count = 0;

for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
        if (grid[r][c] === "#") {
            for (let s = 1; r + s < grid.length && c + s < grid[0].length; s++) {
                if (grid[r][c + s] === "#" && grid[r + s][c] === "#" && grid[r + s][c + s] === "#") {
                    count++;
                }
            }
        }
    }
}

console.log(count);