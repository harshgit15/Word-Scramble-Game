let currentWord = document.querySelector(".word");
 let currentHint = document.querySelector(".hint");
let timer = document.querySelector(".time");
let input = document.querySelector("#input");
let checkWordBtn = document.querySelector(".check-btn");
let refreshBtn = document.querySelector(".refresh-btn");
let questions = [
    
                                ["OCMIC","Funny illustrated story 📚"],
                                ["OTRBO","Machine that can do tasks 🤖" ],
                                ["REUPSHERO", "Saves people 🦸"],
                                ["AMCPING", "Outdoor adventure 🏕️ "],
                                ["EOTLCSAHOC","Sweet treat 🍫"],
                                ["OTFLOABL","Popular sport ⚽"],
                                ["NOGARD", "Fire-breathing fantasy 🐉" ],
                                 ["TAREPI","Loves treasure and  ships 🏴‍☠️"],
                                 [ "NUDSOINAR", "Huge extinct animal 🦖"],
                                 ["NIPGUEN","Black-and-white bird 🐧"]

];
let generatedNumber;
 let randomNumber = Math.floor(Math.random() * (9 + 1));
    generatedNumber = randomNumber;
let randomWord = questions[generatedNumber][0];
    currentWord.innerHTML = randomWord;
    currentHint.innerHTML = questions[generatedNumber][1];
let answers = ["COMIC","ROBOT","SUPERHERO","CAMPING","CHOCOLATE","FOOTBALL","DRAGON","PIRATE","DINOSAUR","PENGUIN"];
   let userGuess; 


refreshBtn.addEventListener("click", function () {
  totalSeconds = 31;

  window.location.reload();
  console.log("page refeshed!");
});

checkWordBtn.addEventListener("click", function () {
   userGuess = input.value.toUpperCase();

  if (userGuess == "") {
    alert("Please enter value!");
  } else if (userGuess === answers[generatedNumber]) {
    alert("Congratulations! You guessed the correct word.");
  } else {
    alert("Oops! Incorrect word.");
  }
});
 
   
let totalSeconds = 31;
let timeLeft; 

let clock = setInterval(() => {
     totalSeconds--;
     timeLeft = String(totalSeconds).padStart(2, "0");
     timer.innerHTML = timeLeft + "s";
 
     if(userGuess === answers[generatedNumber]){
        clearInterval(clock);
     }

     if (totalSeconds <= 0) {
       clearInterval(clock);
     }
 
        if(timeLeft === "00"){
            alert("Oops! Correct word was: "+ answers[generatedNumber]);
        }


     
   }, 1000);
  