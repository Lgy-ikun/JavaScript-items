var texts = ["云南白药新品推荐！", "弹力护龈牙刷套装，守护牙齿更在行！"];
var speed = 150; // 打字速度，单位为毫秒

let index = 0;
let line = 0;
let line1 = document.getElementById('line1');
let line2 = document.getElementById('line2');

function typeWriter() {
	if (line < texts.length) {
		if (index < texts[line].length) {
			if (line === 0) {
				line1.textContent += texts[line].charAt(index);
			} else {
				line2.textContent += texts[line].charAt(index);
			}
			index++;
			setTimeout(typeWriter, speed);
		} else {
			line++;
			index = 0;
			setTimeout(typeWriter, speed);
		}
	}
}

// 开始打字效果
typeWriter();