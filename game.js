let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const choice = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    console.log(randIdx);
    return choice[randIdx];
};

const gameDraw = () => {
    msg.innerHTML = "Game was Draw !! try again ";
    msg.style.backgroundcolor = "#081b31" ;
};
 
const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerHTML = `You Win your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerHTML = `you lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    // function calling of generate comp choice
    const compChoice = genCompChoice();
    if(userChoice == compChoice){
        // call function for gamedraw
        gameDraw();
    } else {
        let userWin = true;
        if(userChoice == "rock"){
            // paper or scissors
            userWin = compChoice =="paper" ? false : true ;
        }else if(userChoice == "paper"){
            //rock or scissors
            userWin = compChoice == "scissors" ? false : true;
        }else{
            //rock or paper
            userWin = compChoice == "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }    
};

choices.forEach((choice) => {
    choice.addEventListener("click" ,() => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});