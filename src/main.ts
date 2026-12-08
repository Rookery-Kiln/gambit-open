
import "./styles/style.css";
import { createBoard, type Board} from "./engine/board";
import { renderBoard } from "./ui/board";
import { pawnMoves } from "./engine/moves";

const app=document.querySelector<HTMLDivElement>("#app")

if(!app){
  throw new Error("Application container not found.")
}
const boardCont: HTMLDivElement = app

const board : Board = createBoard();
let selectedIndex : number | null = null; 

function handleSquareClick(index:number): void{
  const piece = board[index];
  console.log("selected square", index)

 // console.log("white pawn at e2:")
  //pawnMoves(board,52)
  //console.log("blak pawn at e7")
 // pawnMoves(board,12)

  if(selectedIndex === null ){
    if(!piece || piece.color !== "white"){
      return;
    }
    selectedIndex = index
  }else if(selectedIndex === index){
    selectedIndex = null;
  }else if(piece?.color === "white"){
    selectedIndex = index;
  }else{
    selectedIndex = null
  }
  renderBoard(board,boardCont,selectedIndex)
}

renderBoard(board,boardCont,selectedIndex)

boardCont.addEventListener('click',(e:MouseEvent) =>{
  console.log("board clicked")
    const target = e.target;
    if(!(target instanceof HTMLElement)){
      return
    }
    const square = target.closest<HTMLButtonElement>(".square");
    if(!square || !boardCont.contains(square)){
      return;
    }
    const index = Number(square.dataset.index);
    if(!Number.isInteger(index) || index < 0 || index >= 64){
      return
    }
    handleSquareClick(index);
});

