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
   let computerChoice = getComputerChoice();
  let humanChoice = null;
  humanChoice.addEventListener("click", function (){
  
  }) 
   
  
    
   let compchoice  = document.getElementById("computerChoice");
   function cochoice(){
    if(computerChoice == "rock"){
      return "rock" ;
    }
    else if(computerChoice == "paper"){
      return "paper"
    }
    else if(computerChoice == "scissors"){
      return "scissors"
    }
    else {
      return 0 ;
    }
   }

   compchoice.textContent = cochoice() ;
   let player = document.getElementById("plmarks");
   let comp = document.getElementById("comarks")

    function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        return 0;
    }
    else if ((humanChoice === "rock" && computerChoice === "scissors")
         || (humanChoice === "paper" && computerChoice === "rock") 
        || (humanChoice === "scissors" && computerChoice === "paper")){
return player++ ;
        }
        else {
            return comp++;
        }
    }
     
    