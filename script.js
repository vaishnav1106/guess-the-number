"use strict";

//===============================================================================================================



// console.log(document.querySelector(".message").textContent);
// document.querySelector(".message").textContent = `🎉 Correct Number !`;


// document.querySelector('.number').textContent = 13
// document.querySelector('.score').textContent = 10

// console.log(document.querySelector('.guess').value);
// document.querySelector('.guess').value = 23

//===============================================================================================================================

// handling the button

let secretNumber = Math.trunc(Math.random()*20)+1

let score = 20

let highScore = 0

//to display the number

document.querySelector('.check').addEventListener('click',function(){
    const guess =Number( document.querySelector('.guess').value)
    console.log(guess, typeof guess)          
    //  when there is no inputs
    if(!guess){
        document.querySelector(".message").textContent = '⛔ No Number!'
        document.querySelector('body').style.backgroundColor = '#FF0000'
    }
    // when the players win
    else if (guess === secretNumber){

       document.querySelector(".message").textContent = `🎉 Correct Number !`
       document.querySelector(`.number`).textContent = secretNumber
       document.querySelector('body').style.backgroundColor = '#60b347'
       document.querySelector('.number').style.width = '50rem'

       if (score >highScore){
        highScore = score
        document.querySelector('.highScore').textContent = highScore
       }
    }
    //when the guess has a higher value
    else if (guess > secretNumber){
         document.querySelector(".message").textContent = `📈 Too High !`;
          document.querySelector('body').style.backgroundColor = '#8B0000'
        if(score > 1) {
       
        score--
        document.querySelector('.score').textContent = score
        }
        else{
            document.querySelector(".message").textContent = `😔 You lost the Game !`;
            document.querySelector(".score").textContent = 0 ;
        }
    }
    // when the guess is lower value
    else if (guess < secretNumber){
        document.querySelector(".message").textContent = `📉 Too Low !`;
        document.querySelector("body").style.backgroundColor = '#444444'
       
        if(score > 1) {
         score--
        document.querySelector('.score').textContent = score
        }
        else{
            document.querySelector(".message").textContent = `😔 You lost the Game !`;
            document.querySelector('.score').textContent = 0
        }
    }


})

document.querySelector('.again').addEventListener('click',function(){
    score=20
    secretNumber = Math.trunc(Math.random()*20)+1//here the score area return to 20 
    
    document.querySelector('.message').textContent = 'Start Guessing...'
    document.querySelector('.score').textContent = score
    document.querySelector('.number').textContent = "?"
    document.querySelector('.guess').value =  ""
    document.querySelector('body').style.backgroundColor = '#222'
    document.querySelector('.number').style.width = '15rem'
})


// ================================================================================================================================================================