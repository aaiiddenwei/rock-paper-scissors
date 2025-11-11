let userPoint = 0
let computerPoint = 0
let round = 0
let isGaming = true

const rockButton = document.querySelector("#rock-btn")
const paperButton = document.querySelector("#paper-btn")
const scissorsButton = document.querySelector("#scissors-btn")
const resultDiv = document.querySelector("#results")

rockButton.addEventListener("click", () => playRound(getComputerChoice(), "ROCK"))
paperButton.addEventListener("click", () => playRound(getComputerChoice(), "PAPER"))
scissorsButton.addEventListener("click", () => playRound(getComputerChoice(), "SCISSORS"))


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
    if (!isGaming) {
        resultDiv.replaceChildren()
        userPoint = 0
        computerPoint = 0
        isGaming = true
        round = 0
    }

    round++
    let resultMessage = `Round ${round}: `

    if (computerChoice === userChoice) {
        resultMessage += "Draw!"
        userPoint++
        computerPoint++
    } else {    
        if (computerChoice === "ROCK") {
            if (userChoice === "PAPER") {
                resultMessage += "You win!"
                userPoint++
            } else {
            resultMessage += "You lose!"
            computerPoint++
            }
        }

        if (computerChoice === "PAPER") {
            if (userChoice === "SCISSORS") {
                resultMessage += "You win!"
                userPoint++
            } else {
            resultMessage += "You lose!"
            computerPoint++
            }
        }

        if (computerChoice === "SCISSORS") {
            if (userChoice === "ROCK") {
                resultMessage += "You win!"
                userPoint++
            } else {
            resultMessage += "You lose!"
            computerPoint++
            }
        }
    }

    const roundResultParagraph = document.createElement("p")
    roundResultParagraph.textContent += resultMessage
    resultDiv.appendChild(roundResultParagraph)
    
    if (round === 5) {
        endGame()
    }
}

function endGame() {
    let winner;
    const gameResultParagraph = document.createElement("p")
    const userPointParagraph = document.createElement("p")
    const computerPointParagraph = document.createElement("p")
    
    if (userPoint === computerPoint) {
        winner = null
    } else if (userPoint > computerPoint) {
        winner = "You"
    } else {
        winner = "Computer"
    }

    gameResultParagraph.textContent = `Game over! ${winner ? `Winner: ${winner}` : "It's a draw!"}`
    userPointParagraph.textContent = `Your points: ${userPoint}`
    computerPointParagraph.textContent = `Computer's points: ${computerPoint}`

    resultDiv.appendChild(gameResultParagraph)
    resultDiv.appendChild(userPointParagraph)
    resultDiv.appendChild(computerPointParagraph)
    isGaming = false
}
