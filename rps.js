

const choices = document.querySelector('#options');
const display = document.querySelector('#results');
const roundHeader = document.querySelector(".round-header");

const playerChoiceText = document.querySelector('#player-c-text');
const computerChoiceText = document.querySelector("#computer-c-text")
const playerImage = document.querySelector('#player-c-img');
const computerImage = document.querySelector('#computer-c-img');

const roundResult = document.createElement('p');
const scoreDisplay = document.createElement('p');

display.appendChild(roundResult);
display.appendChild(scoreDisplay);

let computerScore = 0;
let playerScore = 0;
let round = 1;
let gameWon = false;
let winDivTriggered = false;

choices.addEventListener('click', playGame);



function getComputerChoice(){
    //variable declaration
    let randNum;
    let choice;

    //using math.random to generate a random number between 1 & 3
    //floor is used to round the number down to the nearest whole number
    randNum = Math.floor(Math.random() * 3) +1;
    
    //switch that assigns choice a string value based on the random number
    switch(randNum){
        case 1:
            choice = "Rock";
            break;
        
        case 2:
            choice = "Paper";
            break;
        
        case 3:
            choice = "Scissors";
            break;
        
        //not adding default as there cannot be any other number except 1,2,3
    }
    return choice;
}


//create a function getHumanChoice that asks the user their choice and return it
//create a variable for storing user choice
//create a loop condition variable
//create a repeating cycle where user is asked to enter a choice of rock paper or scissors
//store their choice in a variable
//check if the choice is valid
//if the choice is not valid alert the user and ask them to renter a valid choice
//keep repeating until the user enters a valid choice
//if the choice is valid, stop repeatings, capitalize it and return it
// return the user's choice

function resetGame(){
    playerScore = 0;
    computerScore = 0;
    round = 1;
    roundHeader.textContent = '';
    playerChoiceText.textContent = '';
    computerChoiceText.textContent = '';
    roundResult.textContent = '';
    scoreDisplay.textContent = '';
    playerImage.src = "white_square.jpg";
    computerImage.src = "white_square.jpg";

    gameWon = false;
    winDivTriggered = false;
}

function setChoiceImages(playerChoice, computerChoice){

    playerImage.src = `${playerChoice}.png`;
    computerImage.src = `${computerChoice}.png`;
}

//create a function that plays a single round
//enter the human and computer choices
//compare them to determine who wins: Rock beats scissors, paper beats rock and scissors beats paper
//increase the score of the winner
//announce the round winner: tell the choices and the winner
//if there is a tie and no winner then keep the scores at 0
//announce a tie
//return 0 for computer win, 1 for player win and 2 for tie

function playRound(humanChoice, computerChoice){
    
    roundHeader.textContent = `Round ${round}`;
    playerChoiceText.textContent = humanChoice;
    computerChoiceText.textContent = computerChoice;
    round++;

    setChoiceImages(humanChoice, computerChoice);

    switch(humanChoice){
        //when player chooses rock
        case 'Rock':
            if (computerChoice === 'Paper'){
                console.log("Paper beats Rock, you lost!");
                roundResult.textContent = "Paper beats Rock, you lost!";
                
                return 0;
            }
            else if(computerChoice === 'Scissors'){
                console.log("Rock beats Scissors, you win!");
                roundResult.textContent = "Rock beats Scissors, you win!";
                display.appendChild(roundResult);
                return 1;
            }
            else{
                console.log("you both chose Rock, its a tie!");
                roundResult.textContent = "you both chose Rock, its a tie!";
                display.appendChild(roundResult);
                return 2;
            }
            //break not needed as we are returning
        //when player chooses paper
         case 'Paper':
            if (computerChoice === 'Scissors'){
                console.log("Scissors beats Paper, you lost!");
                roundResult.textContent = "Scissors beats Paper, you lost!";
                display.appendChild(roundResult);
                return 0;
            }
            else if(computerChoice === 'Rock'){
                console.log("Paper beats Rock, you win!");
                roundResult.textContent = "Paper beats Rock, you win!";
                display.appendChild(roundResult);
                return 1;
            }
            else{
                console.log("you both chose Paper, its a tie!");
                roundResult.textContent = "you both chose Paper, its a tie!";
                display.appendChild(roundResult);
                return 2;
            }

            //when player chooses Scissors
             case 'Scissors':
            if (computerChoice === 'Rock'){
                console.log("Rock beats Scissors, you lost!");
                roundResult.textContent = "Rock beats Scissors, you lost!";
                display.appendChild(roundResult);
                return 0;
            }
            else if(computerChoice === 'Paper'){
                console.log("Scissors beats Paper, you win!");
                roundResult.textContent = "Scissors beats Paper, you win!";
                display.appendChild(roundResult);
                return 1;
            }
            else{
                console.log("you both chose Scissors, its a tie!");
                roundResult.textContent = "you both chose Scissors, its a tie!";
                display.appendChild(roundResult);
                return 2;
            }
            break;
    }
}


//create a function that runs the game for 5 rounds called playGame
//game will last 5 rounds by calling playRound 5 times
//declare variables to hold human and computer scores
//declare a variable to track the number of rounds and initialize to 0
//declare variables to store the human choice and computer choice
//declare a variable to determine the winner of each round
//create loop for 5 rounds
//at the end of the 5 rounds check who has the higher score and announce the winner

function playGame(event){

    if(!gameWon){
        const humanChoice = event.target.id;
        const computerChoice = getComputerChoice();

        roundWinner = playRound(humanChoice, computerChoice);

        switch(roundWinner){
            case 0:
                computerScore++;
                break;
            
            case 1:
                playerScore++;
                break;

            case 2:
                break;
        }

        if(playerScore === 5 || computerScore === 5){
            gameWon = true;
        }

        scoreDisplay.textContent = `Score: Player ${playerScore} Computer ${computerScore}`
    }
    
    if(gameWon && !winDivTriggered) {

        winDivTriggered = true;
        const finalResultsContainer = document.createElement('div');
        const finalResultsDisplay = document.createElement('p');
        const playAgainBtn = document.createElement('button');

        playAgainBtn.textContent = "Play Again";
        console.log("runs");

        if (playerScore > computerScore){
            finalResultsDisplay.textContent = 
                `Congratulations you won!
                Final Score: You ${playerScore} computer ${computerScore}`;
        }
        else if(playerScore < computerScore){
            finalResultsDisplay.textContent = 
                `Oh man you lost!
                Final Score: You ${playerScore} computer ${computerScore}`;
        }
        else{
            finalResultsDisplay.textContent = 
                `It was a tie, thats crazy!
                Final Score: You ${playerScore} computer ${computerScore}`;
        }

        finalResultsContainer.appendChild(finalResultsDisplay);
        finalResultsContainer.appendChild(playAgainBtn);

        display.appendChild(finalResultsContainer);

        playAgainBtn.addEventListener('click', () => {
            
            resetGame();
            playAgainBtn.parentNode.remove();

        })
    }
}

