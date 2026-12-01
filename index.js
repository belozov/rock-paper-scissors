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