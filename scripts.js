const display = document.querySelector(".display")
const buttons = document.querySelectorAll(".button")

function handleButton(value) {
    console.log(display);

    if (value.target.textContent === 'AC') {
      display.textContent = 0
    } else if (value.target.textContent === '+/-') {
        display.textContent = eval(display.textContent)
      if (display.textContent < 0){
        display.textContent = display.textContent.slice(1)
      } else {
          display.textContent = '-' + display.textContent
      }
    } else if (value.target.textContent === '%'){
        display.textContent = eval(display.textContent) + "%"
    } else if (value.target.textContent === '÷'){
        display.textContent += "÷"
    } else if (value.target.textContent === '×'){
        display.textContent += "×"
    } else if (value.target.textContent === '−'){
        display.textContent += "−"
    }else if (value.target.textContent === '='){
        const result = eval(display.textContent.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-"))
        console.log(result);
        display.textContent = result
    } else {
      if (display.textContent === "0" && value.target.textContent !== "."){
        display.textContent = value.target.textContent
      } else {
          display.textContent += value.target.textContent
      }
    }
}

buttons.forEach(button => {
  button.addEventListener('click', handleButton);
})