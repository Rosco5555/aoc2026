const fs = require('node:fs');
fs.readFile('day1.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }


    occs = {}

    const nums = data.split("\n");
    for (var num of nums){
        if (occs[num]){
            occs[num]++;
        } else {
            occs[num] = 1;
        }
    }

    console.log(occs);

    const occsSorted =  Object.entries(occs).sort((a, b) => b[1] - a[1]);
    const occsSortedAsc =  Object.entries(occs).sort((a, b) => a[1] - b[1]);


    console.log(occsSorted);

    console.log(parseInt(occsSorted[0]) * parseInt(occsSorted[1]) * parseInt(occsSorted[2]));

    console.log(parseInt(occsSortedAsc[0]) * parseInt(occsSortedAsc[1]) * parseInt(occsSortedAsc[2]));

});

