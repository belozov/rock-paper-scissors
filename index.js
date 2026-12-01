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

let humanScore = 0
let computerScore = 0

for ( let i = 0; i < 5; i++ ){
  let human = getHumanChoice()
  let computer = getComputerChoice()
  let result = playRound(computer, human);

    console.log(`computer:${computer}`)
    console.log(`human:${human}`)
    console.log(result)

  if (result == 'human wins') a++
  else if (result == 'computer wins') b++
}
if(humanScore>computerScore){
  const advantage = humanScore-computerScore
  console.log(`human won with ${advantage} points advantage!`)
  console.log(`human: ${humanScore} points`)
  console.log(`computer: ${computerScore} points`)

}else if(computerScore>humanScore){
  const advantage = humanScore-computerScore
  console.log(`computer won with ${advantage} points advantage!`)
  console.log(`human: ${humanScore} points`)
  console.log(`computer: ${computerScore} points`)
} else console.log('its a tie!')

