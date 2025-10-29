let computerScore = 0;
let userScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const playerScore = document.querySelector("#player_score");
const compScore = document.querySelector("#computer_score");
const msg_container = document.querySelector(".msg-container");
const start_button = document.querySelector(".start-button");
const resetButton = document.querySelector("#resetButton");


start_button.addEventListener("click",()=>{
    userScore = 0;
    computerScore = 0;
    playerScore.innerText = userScore;
    compScore.innerText = computerScore;
    msg_container.classList.add("hide");
});

resetButton.addEventListener("click",()=>{
    userScore = 0;
    computerScore = 0;
    playerScore.innerText = userScore;
    compScore.innerText = computerScore;
    msg_container.classList.add("hide");
});


choices.forEach((choice) =>{
  choice.addEventListener("click",()=>{
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });    
});

const getComputerChoice = () => {
    const ch = ["rock", "paper", "scissor"];
    const randonIdx = Math.floor(Math.random()*3);
    return ch[randonIdx];
}

const drawGame = () =>{
    msg.innerText = "It's a Draw! move on to the next round.";
    msg.style.backgroundColor = "gray";
    return; 
}

const playGame = (userChoice) => {
    const computerChoice = getComputerChoice();
    if(userChoice === computerChoice){
      drawGame();
     }else{
       let userWin = true;
       if(userChoice === "rock"){
          userWin = computerChoice === "scissors" ? true : false;
        }else if(userChoice === "paper"){
          userWin = computerChoice === "rock" ? true : false;
        }else{
            userWin = computerChoice === "paper" ? true : false;
        }
        showWinner(userWin, computerChoice, userChoice);
    }   
 };
 const showWinner = (userWin,computerChoice,userChoice) =>{
     if(userWin){
        userScore++;
        playerScore.innerText = userScore;
        if(userScore === 10){
        msg.innerText = "You Win!";
        msg_container.classList.remove("hide");
        }
     }else{
        computerScore++;
        compScore.innerText = computerScore;
        if(computerScore === 10){
        msg.innerText = "Computer Wins!";
        msg_container.classList.remove("hide");
        }
     }
 };
