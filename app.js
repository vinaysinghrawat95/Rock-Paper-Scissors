const choices = document.querySelectorAll(".choice");
let mesg = document.querySelector("#mesg");
let userScore = document.querySelector("#user-score");
let compScore = document.querySelector("#comp-score");


let userScoreCount = 0;
let compScoreCount = 0;

const gemComChoice = () => {
    let choiceArr = ["rock", "paper", "scissors"];
    let compChoice = choiceArr[Math.floor(Math.random() * 3)];
    return compChoice;
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        mesg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        mesg.style.backgroundColor = "green";
        userScoreCount++;
        userScore.innerText = userScoreCount;
    }else{
        mesg.innerText = `Computer Win! ${compChoice} beats ${userChoice}`;
        mesg.style.backgroundColor = "red";
        compScoreCount++;
        compScore.innerText = compScoreCount;
    }
    
}

const playGame = (userChoice) => {
    let compChoice = gemComChoice();

    if (userChoice === compChoice) {
        //Draw
        mesg.innerText = "Match is Draw";
        mesg.style.backgroundColor = "gray";
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //paper, scissors
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        }else {
            // rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
    
}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice)
    });
});


