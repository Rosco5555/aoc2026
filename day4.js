import {Helpers} from './helpers.js';

let data = Helpers.readLines("day4.txt")


function equalsTo(s1, s2, subLen){
    // we know s1.len == s2.len already
    let map = {}
    // some ? at index x = 6
    for(var i = 0; i < s1.length; i++){
        // If at least one is a question mark
        // take s1 as source of truth
        if (s1[i] != '?'){
            // Then must equal
            if (s2[i] == '?'){
                let x = i % subLen;
                if (map[x] != undefined && map[x] != s1[i]){
                    // console.log(map);
                    return false;
                } else {
                    map[x] = s1[i];
                }
            } else if (s1[i] != s2[i]){

                return false;
            }
        } 
    }


    return true;
}


function possibleSubs(s){
    let res = []
    for (var outer = 0 ; outer < s.length; outer++){
        for (var inner = outer; inner < s.length; inner++){
            res.push(s.substring(outer, inner+1));
        }
    }

    return res;
}


function getSmallestRepeatingUnit(s){
    let shortestSub = s;

    let len = s.length;
    
    let subs = possibleSubs(s);

    console.log(subs.length);
    for (var i = 0 ; i < subs.length; i++){
        // console.log(sub);
        let sub = subs[i];

        // console.log(sub, sub.length, shortestSub.length)

        if (sub.length < shortestSub.length){
            // console.log(target, sub)
            // Also need to see if it actually makes the string
            const repeats = len / sub.length | 0;

            let reconstructed = "";
            for (var j = 0; j <= s.length*2; j++){
                reconstructed += sub;
            }

            console.log("testing:", { subLen: sub.length, recon: reconstructed.slice(0, 20), target: s.slice(0, 20) });
            if (equalsTo(s, reconstructed.substring(0, len), sub.length)){
                console.log(shortestSub);
                shortestSub = sub;
            }
            
        }
       
    }

    return shortestSub;
}

let total = 0;
for (var i = 0; i < data.length; i++){
    let res = getSmallestRepeatingUnit(data[i]);
    if (res.length == 0){
        console.log("dud");
    }
    total += res.length;
    // console.log(data[i], res.length)

}

// console.log(total);


// console.log(equalsTo("o??v???y", "oooooooo", 1));

/*
Need to find some 
o??v???y
o?o?o?o?o?o?o?o?o? (2)

why not because no substring of (2) is equal to (1)
o??v???y
What about

o??v?o??v?o??v?o??v?
*/