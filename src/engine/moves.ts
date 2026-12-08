import type { Board } from "./board";

export function pawnMoves(board:Board,formIndex:number):number[]{
    const piece =  board[formIndex];

    if(!piece || piece.type !== "pawn"){
        return []
    }

    const moves: number[] = [];

    const row = Math.floor(formIndex/8);
    const col = formIndex & 8

    const direction = piece.color === "white" ? -1 : 1

    const oneStepRow = row + direction;
    const oneStepIndex = oneStepRow * 8 + col

    if(oneStepRow >= 0 && oneStepIndex < 8 && board[oneStepIndex] === null){
        moves.push(oneStepIndex)

        const startingRow = piece.color === "white" ? 6 : 1
        const twoStepRow  = row + direction * 2
        const twoStepIndex = twoStepRow * 8 + col;
        if(row === startingRow && board[twoStepIndex] === null){
            moves.push(twoStepIndex);
        }
    }

    for(const colOffset of [-1,1]){
        const targetCol = col + colOffset;
        const targetIndex = oneStepRow * 8 + targetCol;
        
        if(oneStepRow < 0 || oneStepRow > 8 || targetCol < 0 || targetCol >= 8 ){
            continue;
        }

        const targetPiece = board[targetIndex];
        if(targetPiece && targetPiece.color !== piece.color){
            moves.push(targetIndex)
        }
    }
    
    return moves

}



