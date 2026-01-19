let list = document.getElementsByClassName("imgs");
let img = document.getElementById("big_image"); //盒子中的 img 标签
let div = document.getElementById("big_img"); //盒子
document.getElementById("btn_close").onclick = function () { //关闭放大图片
    div.style.display = "none";
};

for (var i = 0; i < list.length; i++) {
    list[i].onclick = function iii() {
        open(this);
    };
}
function open(elem) {
    img.setAttribute("src", elem.getAttribute("src")); //将小盒子的 src转给大盒子
    div.style.display = "block";
}
var oSpan = document.getElementById('miaosha');
function tow(n) {

    return n >= 0 && n < 10 ? '0' + n : '' + n;
}
function getDate() {
    //计算出当前时间到 1970 的毫秒数
    var nowDate = new Date();
    var nowTime = nowDate.getTime();
    //计算出截止时间到 1970 的毫秒数
    var endDate = new Date('2024/1/6 00:00:00');
    var endTime = endDate.getTime();
    //计算出倒计时具体秒数
    var second = Math.floor((endTime - nowTime) / 1000);
    if (second > 0) {
        var day = Math.floor(second / 86400);//整数部分代表的是天；一天有24 * 60 * 60 = 86400 秒 ；
        second = second % 86400;//余数代表剩下的秒数；
        var hour = Math.floor(second / 3600);//整数部分代表小时；
        second %= 3600; //余数代表 剩下的秒数；
        var minute = Math.floor(second / 60);
        second %= 60;
    }
    else {
        // clearInterval(id);
        day = hour = minute = second = 0;
    }
    var str = '秒杀剩余时间：' + tow(day) + '<span class="time">天</span>'
        + tow(hour) + '<span class="time">小时</span>'
        + tow(minute) + '<span class="time">分钟</span>'
        + tow(second) + '<span class="time">秒</span>';
    console.log(str)
    oSpan.innerHTML = str;
}
getDate();
setInterval(getDate, 1000);