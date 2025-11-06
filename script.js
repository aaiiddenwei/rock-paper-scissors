function getComputerChoice() {
    const choiceIndex = Math.floor(Math.random() * 3)
    let choice;
    switch(choiceIndex) {
        case 0:
            choice = "ROCK"
            break
        case 1:
            choice = "PAPER"
            break
        case 2:
            choice = "SCISSORS"
    }
    return choice
}

function getUserChoice() {
    return prompt("Please enter your choice:").toUpperCase()
}

function playRound(computerChoice, userChoice) {
    if (computerChoice === userChoice) {
        console.log("Draw!")
        return "draw"
    }

    if (computerChoice === "ROCK") {
        if (userChoice === "PAPER") {
            console.log("You win!")
            return "user"
        }
        console.log("You lose!")
        return "computer"
    }

    if (computerChoice === "PAPER") {
        if (userChoice === "SCISSORS") {
            console.log("You win!")
            return "user"
        }
        console.log("You lose!")
        return "computer"
    }

    if (computerChoice === "SCISSORS") {
        if (userChoice === "ROCK") {
            console.log("You win!")
            return "user"
        }
        console.log("You lose!")
        return "computer"
    }
}

function playGame() {
    let userPoint = 0
    let computerPoint = 0
    let winner;
    for (let i = 0; i < 5; i++) {
        result = playRound(getComputerChoice(), getUserChoice())
        if (result === "draw") {
            userPoint++
            computerPoint++
        } else if (result === "user") {
            userPoint++
        } else {
            computerPoint++
        }
    }
    
    if (userPoint === computerPoint) {
        winner = null
    } else if (userPoint > computerPoint) {
        winner = "You"
    } else {
        winner = "Computer"
    }

    console.log(`Game over! ${winner ? `Winner: ${winner}` : "It's a draw!"}
        Your points: ${userPoint}
        Computer's points: ${computerPoint}`)
}

playGame()