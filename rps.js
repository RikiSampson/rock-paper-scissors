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
            const line = document.createElement('div'); 
            line.textContent = 'Draw!'; 
            narration.append(line); 
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            const line = document.createElement('div'); 
            line.textContent = 'You win! Rock beats scissors.'; 
            narration.append(line); 
            humanScore += 1; 
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            const line = document.createElement('div'); 
            line.textContent = 'You lose! Paper beats rock.'; 
            narration.append(line); 
            computerScore += 1; 
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            const line = document.createElement('div'); 
            line.textContent = 'You win! Paper beats rock.'; 
            narration.append(line);
            humanScore += 1; 
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            const line = document.createElement('div'); 
            line.textContent = 'You lose! Scissors beats paper.'; 
            narration.append(line); 
            computerScore += 1; 
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            const line = document.createElement('div'); 
            line.textContent = 'You win! Scissors beats paper.'; 
            narration.append(line); 
            humanScore += 1; 
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            const line = document.createElement('div'); 
            line.textContent = 'You lose! Rock beats scissors.'; 
            narration.append(line); 
            computerScore += 1; 
        } 
        scoreline.textContent = 'You: ' + humanScore + ', ' + 'Computer: ' + computerScore;  
        if (humanScore === 5 || computerScore === 5) {
            if (humanScore === 5) {
                finalAnnounce.textContent = 'You win the overall game!'
            }
            else {
                finalAnnounce.textContent = 'You lose the overall game!'
            }
            rockButton.disabled = true; 
            scissorsButton.disabled = true; 
            paperButton.disabled = true; 
            finalAnnounce.style.fontWeight = 'bold';
            const resetButton = document.createElement('button'); 
            resetButton.textContent = 'Reset'; 
            body.append(resetButton); 
            resetButton.addEventListener('click', (e) => {
                scoreline.textContent = 'You: 0, Computer: 0'; 
                narration.replaceChildren(); 
                rockButton.disabled = false; 
                scissorsButton.disabled = false; 
                paperButton.disabled = false; 
                humanScore = 0; 
                computerScore = 0;
                finalAnnounce.textContent = ''; 
                e.currentTarget.remove(); 
            });
        }
    }
    // playRound(getHumanChoice(), getComputerChoice()); 
    // playRound(getHumanChoice(), getComputerChoice()); 
    // playRound(getHumanChoice(), getComputerChoice()); 
    // playRound(getHumanChoice(), getComputerChoice()); 
    // playRound(getHumanChoice(), getComputerChoice()); 
    const body = document.querySelector('body'); 
    const rockButton = document.createElement('button'); 
    const scissorsButton = document.createElement('button'); 
    const paperButton = document.createElement('button'); 
    
    rockButton.textContent = 'Rock'; 
    scissorsButton.textContent = 'Scissors'; 
    paperButton.textContent = 'Paper'; 
    
    body.appendChild(rockButton); 
    body.appendChild(scissorsButton); 
    body.appendChild(paperButton); 

    rockButton.addEventListener('click', () => {
        playRound('rock', getComputerChoice()); 
    });
    scissorsButton.addEventListener('click', () => {
        playRound('scissors', getComputerChoice()); 
    })
    paperButton.addEventListener('click', () => {
        playRound('paper', getComputerChoice()); 
    })

    const scoreline = document.createElement('div'); 
    scoreline.textContent = 'You: 0, Computer: 0'  
    body.appendChild(scoreline); 

    const finalAnnounce = document.createElement('div'); 
    body.appendChild(finalAnnounce); 

    const narration = document.createElement('div'); 
    body.appendChild(narration); 

    // if (humanScore === computerScore) {
    //     console.log("Final result: Draw!: " + humanScore + " - " + computerScore)
    // } else if (humanScore >= computerScore) {
    //     console.log("Final result: Win!: " + humanScore + " - " + computerScore)
    // } else if (humanScore <= computerScore) {
    //     console.log("Final result: Loss!: " + humanScore + " - " + computerScore)
    // }     
}

playGame(); 