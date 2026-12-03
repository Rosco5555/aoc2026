import {Helpers} from './helpers.js';

let data = Helpers.readLines("day3.txt")

function countSquaresAtPos(board, x,y){
   // Start from top left
    let d = 1;
    let total = 0;

    // bounded
    while ((x + d < board.length) && (y + d < board[1].length)){
        // top right
        // need to actually rotate each part


        let topRight = board[x][y+d] == '#';
        let bottomLeft = board[x+d][y] == '#';
        let bottomRight = board[x+d][y+d] == '#';

        if (topRight && bottomLeft && bottomRight){
            const square = [[x,y], [x, y+d], [x+d, y], [x+d,y+d]];
        
            total++;
        }
        d++;
    }

    return total;;
}

function countSquares(board){
    let total = 0;
    let totalRotated = 0;
    for (var y = 0; y < board.length; y++){
        for(var x = 0; x < board.length; x++){
            if (board[x][y] == '#'){
                // total+= countSquaresAtPos(board,x,y);
                totalRotated+= countSquaresAtPosWithRotation(board,x,y);
            }
        }
    }
    return [total, totalRotated];
}

let totalSquares = countSquares(data);
console.log(totalSquares[0]);
console.log(totalSquares[1]);

function countSquaresAtPosWithRotation(board, x,y){
   // Start from top left
    let d = 1;
    let total = 0;

    // bounded
    while ((x + d < board.length) && (y + d < board[1].length)){
    

    
   
        const square = [[x,y], [x, y+d], [x+d, y], [x+d,y+d]];
        
        /for
    
    
    
    
        if (checkSquare(board, rotatedSquare)){
            total++;
        }
    
        d++;
    }

    return total;;
}

function checkSquare(board, square){
    for(var pos of square){
        if (board[pos[0]][pos[1]] != '#'){
            return false;
        }
    }
    return true;
}
