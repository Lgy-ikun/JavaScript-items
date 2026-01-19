const CheckBtn = document.getElementById("check-btn");
const ClearBtn = document.querySelector("#clear-btn");
const inputCtn = document.getElementById("user-input");
const resultsDiv = document.querySelector("#results-div");
const checkFunction = () => {
  const inputNumber = inputCtn.value.trim();
  if (inputNumber === "") {
    alert("Please provide a phone number");
    return;
  }
  if (regex.test(inputNumber)) {
    resultsDiv.innerHTML += `<p class="results-text">Valid US number: ${inputNumber}</p>`
  }else {
    resultsDiv.innerHTML += `<p class="results-text invalid">Invalid US number: ${inputNumber}</p>`;
  }
}
const regex1 = /^1\s\d\d\d\-\d\d\d\-\d\d\d\d$/ /* 第一次自己写的，本来想写多个regex没想到可以用一个写*/
const regex = /^(1\s?)?(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;/* 看了答案，获取思路然后自己重新写regex2 但是我觉得[-\s]?应该写在里面，就是我写的regex2*/

const regex2 = /^(1\s?)?(\d{3}[-\s]?|\(\d{3}\)\s?)\d{3}[-\s]?\d{4}$/
const clearFunction = () => {
  resultsDiv.textContent = ""
}
CheckBtn.addEventListener("click", checkFunction);
ClearBtn.addEventListener("click", clearFunction)