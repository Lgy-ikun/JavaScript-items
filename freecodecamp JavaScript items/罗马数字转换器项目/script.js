const convertButton = document.getElementById("convert-btn");
const numberInput = document.getElementById("number");
const outputElement = document.getElementById("output");
let nowMessage = null;
const convertToRoma = (input) => {
  const romanMap = [
    {number:"M", change:1000},
    {number:"CM", change:900},
    {number:"D", change:500},
    {number:"CD", change:400},
    {number:"C", change:100},
    {number:"XC", change:90},
    {number:"L", change:50},
    {number:"XL", change:40},
    {number:"X", change:10},
    {number:"IX", change:9},
    {number:"V", change:5},
    {number:"IV", change:4},
    {number:"I", change:1}
  ];
  let result = "";

  for (const {number, change} of romanMap) {
    while(input >= change) {
      result += number;
      input -= change;
      if (input === 0) {
        return result;
      }
    }
  }
}
  const messageTime = (text, delayTime) => {
    clearTimeout(nowMessage);
    outputElement.style.display = "block";
    outputElement.textContent = text;
    nowMessage = setTimeout(() => {
      outputElement.style.display = "none";
    }, delayTime);
  }

const checkUserInput = () => {
  const inputNumber = parseInt(numberInput.value);
  if(!inputNumber||isNaN(inputNumber)) {
    messageTime("Please enter a valid number",2000);
    return;
  }else if (inputNumber < 1) {
    messageTime("Please enter a number greater than or equal to 1",2000);
    return;
  }else if (inputNumber > 3999) {
    messageTime("Please enter a number less than or equal to 3999",2000);
    return;
  }
  const changeResultRoman = convertToRoma(inputNumber);
  outputElement.style.display = "block";
  outputElement.textContent = changeResultRoman;
}
convertButton.addEventListener("click", checkUserInput);
