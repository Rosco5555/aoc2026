const fs = require('node:fs');

const productOfThree = (entries) => parseInt(entries[0]) * parseInt(entries[1]) * parseInt(entries[2]);

function readLines(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        const lines = data.split(/\r?\n/);
        return lines;
    } catch (err) {
        return [];
    }
}

occs = {}

const lines = readLines('./day1.txt');

for (var num of lines){
    if (occs[num]){
        occs[num]++;
    } else {
        occs[num] = 1;
    }
}

const occsSorted =  Object.entries(occs).sort((a, b) => b[1] - a[1]);
const occsSortedAsc =  Object.entries(occs).sort((a, b) => a[1] - b[1]);

console.log("PART ONE: ", parseInt(productOfThree(occsSorted)));
console.log("PART TWO: ", parseInt(productOfThree(occsSortedAsc)));
