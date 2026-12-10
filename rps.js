//console.log("Hello World")

function getComputerChoice() {
    let x = Math.floor(Math.random()*3); 
    if (x===0) {
        return "rock"; 
    } else if (x===1) {
        return "scissors"; 
    } else {
        return "paper"; 
    }
}
//console.log(getComputerChoice()); 

function getHumanChoice() {
    return prompt("Choose rock, paper, or scissors!"); 
}

//console.log(getHumanChoice())

function playGame() {
    let humanScore = 0; 
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase(); 
        if (humanChoice === computerChoice) {
            console.log("Draw!")
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors.")
            humanScore += 1; 
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! Paper beats rock.")
            computerScore += 1; 
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats rock.")
            humanScore += 1; 
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! Scissors beats paper.")
            computerScore += 1; 
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats paper.")
            humanScore += 1; 
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! Rock beats scissors.")
            computerScore += 1; 
        } 
    }
    playRound(getHumanChoice(), getComputerChoice()); 
    playRound(getHumanChoice(), getComputerChoice()); 
    playRound(getHumanChoice(), getComputerChoice()); 
    playRound(getHumanChoice(), getComputerChoice()); 
    playRound(getHumanChoice(), getComputerChoice()); 
    if (humanScore === computerScore) {
        console.log("Final result: Draw!: " + humanScore + " - " + computerScore)
    } else if (humanScore >= computerScore) {
        console.log("Final result: Win!: " + humanScore + " - " + computerScore)
    } else if (humanScore <= computerScore) {
        console.log("Final result: Loss!: " + humanScore + " - " + computerScore)
    }     
}

playGame(); 