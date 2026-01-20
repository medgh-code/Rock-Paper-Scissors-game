const closeBtn = document.querySelector(".closeBtn")
const rules = document.querySelector(".rules")
const result = document.querySelector(".result")
const choices = document.querySelector(".choices")
const playAgain = document.querySelector(".playAgain")
const resultValue = document.querySelector(".resultValue")

closeBtn.addEventListener("click",function(){
  const overlay = closeBtn.parentElement.parentElement.parentElement;
 overlay.classList.toggle("hidden")
})

rules.addEventListener("click",function(){
    const overlay = document.querySelector(".overlay")
    overlay.classList.toggle("hidden")
})

playAgain.addEventListener("click",()=>{
    result.classList.add("hidden")
    choices.classList.remove("hidden")
    resultValue.classList.add("hidden")
})

choices.querySelectorAll(".choice").forEach(element => {
    element.addEventListener("click",function(){
        const myChoice = result.querySelector(".myChoiceContent")
        const robotChoiceContent = result.querySelector(".robotChoiceContent")
        robotChoiceContent.innerHTML = ""
        myChoice.innerHTML = ""
        const classElement = element.classList[1]
        const div = document.createElement("div")
        div.classList.add(`pick-${classElement}`)
        div.innerHTML = `
           <span class="hidden" style="--i:0;"></span>
          <span  class="hidden" style="--i:1;"></span>
          <span  class="hidden" style="--i:2;"></span>
          <span  class="hidden" style="--i:3;"></span>
          ${element.innerHTML}
`
        myChoice.append(div)
        choices.classList.add("hidden")
        result.classList.remove("hidden")
        setTimeout(()=>{
          randomPick()
          compare()
        },2000)
    })
});
function getWinner(player,robot){
    const h3 = resultValue.querySelector("h1")
    const score = document.querySelector(".scoreValue").querySelector(".number")
    if (player === robot){
        h3.textContent = "DRAW"
        const spans = result.querySelectorAll("span")
         spans.forEach(element=>{
      element.classList.remove("hidden")
    })
        return;
    };
  if ((player - robot + 3) % 3 === 1) {
    h3.textContent = "YOU WIN";
    score.textContent = parseInt(score.textContent) + 1
    const spans = document.querySelector(".myChoiceContent").querySelectorAll("span")
    spans.forEach(element=>{
      element.classList.remove("hidden")
    })
    return;
  } else {
    h3.textContent = "YOU LOSE";
    score.textContent = parseInt(score.textContent) - 1
    const spans = document.querySelector(".robotChoiceContent").querySelectorAll("span")
    spans.forEach(element=>{
      element.classList.remove("hidden")
    })
    return;
  }
}

function compare(){
  const myChoice = result.querySelector(".myChoiceContent")
  const robotChoiceContent = result.querySelector(".robotChoiceContent")

  const children = choices.querySelectorAll(".choice")
  const classWithoutDash = myChoice.children[0]?.classList[0].split("-")[1]
  const classWithoutDash2 = robotChoiceContent.children[0]?.classList[0].split("-")[1]
  let myIndex = null;
  let robotIndex = null;
  children.forEach((element,index)=>{
    if(element.classList.contains(classWithoutDash)){
        myIndex = index;
    }
    if(element.classList.contains(classWithoutDash2)){
        robotIndex = index;
    }
  })
  getWinner(myIndex,robotIndex)
  resultValue.classList.remove("hidden")
}
function randomPick(){
    const randomNumber = Math.floor(Math.random()*3)+1
    const robotChoiceContent = result.querySelector(".robotChoiceContent")
    const children = [...choices.children]
    const classElement =children[randomNumber].classList[1]
    const div = document.createElement("div")
    div.classList.add(`pick-${classElement}`)
    div.innerHTML =`
           <span class="hidden" style="--i:0;"></span>
          <span  class="hidden" style="--i:1;"></span>
          <span  class="hidden" style="--i:2;"></span>
          <span  class="hidden" style="--i:3;"></span>
          ${children[randomNumber].innerHTML}
` 
    robotChoiceContent.append(div)
}