function getComputerChoice(){
  let number = Math.floor(Math.random() * 3);
  if (number === 0){
    return "rock";
  }
  else if (number === 1){
    return "paper";
  }
    else { 
        return "scissors";
}
}
 
function getHumanChoice(){
        let choice = prompt("Enter your choice: ");
        return choice ;
    }

   let computerChoice = getComputerChoice();
   let humanChoice = getHumanChoice();
   
   let humanScore = 0;
   let computerScore = 0;
   
   console.log("Computer chose: " + computerChoice);

    function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        return "It's a tie!";
    }
    else if ((humanChoice === "rock" && computerChoice === "scissors")
         || (humanChoice === "paper" && computerChoice === "rock") 
        || (humanChoice === "scissors" && computerChoice === "paper")){
return "You win! " ;
        }
        else {
            return "You lose!"
        }
    }
     console.log(playRound(humanChoice, computerChoice));