function getComputerChoice(){
  const computerChoice = Math.floor(Math.random()*3) + 1
  if(computerChoice == 1){
    return 'rock';
  } else if(computerChoice ==2){
    return 'scissors'
  }else if(computerChoice==3){
    return 'paper'
  }
}

function getHumanChoice(){
  const userChoice = prompt("Input your choice: Rock, Paper or Scissors").toLowerCase()
  return userChoice
}

function playRound(computer, human){
 
  if (computer == human) return 'draw';
  if (computer == 'rock'  && human=='paper') return 'human wins'
  if (computer == 'paper'  && human=='scissors') return 'human wins'
  if (computer == 'scissors'  && human=='rock') return 'human wins'

  if (human == 'rock'  && computer=='paper') return 'computer wins'
  if (human == 'paper'  && computer=='scissors') return 'computer wins'
  if (human == 'scissors'  && computer=='rock') return 'computer wins'
}
