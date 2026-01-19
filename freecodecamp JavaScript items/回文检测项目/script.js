//绑定
const input = document.querySelector('#text-input');
const checkBtn = document.querySelector('#check-btn');
const result = document.querySelector('#result')
//聚焦
input.addEventListener('focus', () => {
  input.classList.add('input-focused');
  input.classList.remove("input-unfocused");
});
//失焦
input.addEventListener('blur', () => {
  input.classList.remove('input-focused');
  input.classList.add('input-unfocused');
});
//监听check点击事件
checkBtn.addEventListener('click', () => {
  //获取input输入的字体并清除文本前后的空格
  const inputText = input.value.trim();
  result.style.display = 'block';
  if (inputText === "") {
    alert("Please input a value");
    result.innerText = "Please input a value" ;
    result.style.backgroundColor = 'white';
    return;
  }
  //回文检测
  const isPalindrome = checkPalindrome(inputText);
  if (isPalindrome) {
    result.innerText = `${inputText} is a palindrome`;
    result.style.backgroundColor = 'green';
  } else {
    result.innerText = `${inputText} is not a palindrome`;
    result.style.backgroundColor = 'red';
  }
});
//增加回车检查回文
  input.addEventListener('keypress', (a) => {
    if (a.key === 'Enter') {
      checkBtn.click();
    }
  });
//回文检测函数声明
  function checkPalindrome(text)  {
    // 移除所有非字母数字字符并转为小写
    const cleanStr = text.replace(/[^0-9a-zA-Z]/g, '').toLowerCase();  
    // 反转字符串
    const reverseStr = cleanStr.split('').reverse().join('');
    // 比较原字符串和反转字符串
    return cleanStr === reverseStr;
  }