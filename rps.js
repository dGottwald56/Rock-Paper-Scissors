function getComputerChoice() {
    const selection = ["ROCK", "PAPER", "SCISSORS"];
    let choice = Math.floor(Math.random() * 100) + 1;
    return selection[choice % 3];
}

function getHumanChoice() {
    let input = prompt("Please choose rock, paper, or scissors.");
    return input;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice == "PAPER" && computerChoice == "ROCK") {
        console.log("You win! Paper beats Rock.");
        return humanScore++;
    }
    if (humanChoice == "PAPER" && computerChoice == "SCISSORS") {
        console.log("You lose! Scissors beats Paper.");
        return computerScore++;
    }
    if (humanChoice == "PAPER" && computerChoice == "PAPER") {
        console.log("Tie! You both chose Paper.");
    }
    if (humanChoice == "ROCK" && computerChoice == "SCISSORS") {
        console.log("You win! Rock beats Scissors.");
        return humanScore++;
    }
    if (humanChoice == "ROCK" && computerChoice == "PAPER") {
        console.log("You lose! Paper beats Rock.");
        return computerScore++;
    }
    if (humanChoice == "ROCK" && computerChoice == "ROCK") {
        console.log("Tie! You both chose Rock.");
    }
    if (humanChoice == "SCISSORS" && computerChoice == "PAPER") {
        console.log("You win! Scissors beats Paper.");
        return humanScore++;
    }
    if (humanChoice == "SCISSORS" && computerChoice == "ROCK") {
        console.log("You lose! Rock beats Scissors.");
        return computerScore++;
    }
    if (humanChoice == "SCISSORS" && computerChoice == "SCISSORS") {
        console.log("Tie! You both chose Scissors.")
    }
}



//

function playGame() {
    for (let i = 1; i < 6; i++){
        const humanSelection = getHumanChoice().toUpperCase();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log("You win!");
    }
    if (computerScore > humanScore) {
        console.log("You lose!");
    }
}

playGame();