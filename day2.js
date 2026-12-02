import {Helpers} from './helpers.js';

const waypoints = {'r': 0, 'o' : 1, 'y': 2, 'g': 3, 'b' : 4, 'v': 5}

function dist(start, end){
    if (waypoints[start] < waypoints[end]){
        return waypoints[end] - waypoints[start];
    } else {
        const dist_from_r_again = 6-waypoints[start]; 
        return dist_from_r_again + waypoints[end]; 
    }
}

var input = Helpers.readLines("day2.txt")[0];
input = 'r' + input;

var total_dist = 0;
for (var i = 0; i < input.length-1; i++){
    const d = dist(input[i], input[i+1]);
    total_dist += d
}

console.log(total_dist);


// Given some string, starting at r, you look in the string and see what exists there
// that is furthest from r

var input_arr = input.split('');
var res = "r"

var possibilities = input_arr.slice(1);

// console.log(possibilities)

for (var i = 0; i < input.length; i++){
    const s = res[i];

    var waypoints_and_dists = {};

    for (var j = 0; j < possibilities.length; j++){
        const e = possibilities[j];
        const d = dist(s,e);
        waypoints_and_dists[e] = d;
    }


    let max = 0;;
    let furthest_waypoint = "";

    for(const [key, value] of Object.entries(waypoints_and_dists)) {
        if(value > max) {
            furthest_waypoint = key;
            max = value;
        }
    }


    // console.log(res, waypoints_and_dists, possibilities);
    res += furthest_waypoint;
    const tar = possibilities.indexOf(furthest_waypoint);
    possibilities.splice(tar, 1);
    // console.log(res, waypoints_and_dists, possibilities);
    // console.log()

   
}


var total_dist = 0;
for (var i = 0; i < res.length-1; i++){
    const d = dist(res[i], res[i+1]);
    total_dist += d
}

console.log(total_dist);