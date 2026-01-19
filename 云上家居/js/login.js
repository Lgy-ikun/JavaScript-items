window.onload = function () {
    //定义点击出现文字类
    function ClickFrontShow() {
        this.fron = ['云上家居网'];
        this.colo = ['#FF69B4', '#ff6651', 'orange', '#FF00FF', '#00FF7F',
            '#00BFFF', '#BA55D3'];
        this.elBody = document.getElementsByTagName("body")[0];
        this.randomNum = null;
        this.finde = 0;
        this.cls = 0;
    }
    //定义初始化，自定义颜色和字体
    ClickFrontShow.prototype.init = function (frontArray, colorArray) {
        this.fron = frontArray || this.fron;
        this.colo = colorArray || this.colo;
        this.listenMouse();
    }
    //创建文字
    ClickFrontShow.prototype.createFront = function (classname) {
        var self = this;
        let ospan = document.createElement('span');
        let cssText = "position:absolute; width: 160px; height:40px;cursor: default ; transform: translate(-50 %, -50 %); font - weight: bold;opacity: 1; z - index: 1000; transition: 1s;"; //设置样式
        let randomFront = self.fron[self.finde]; //随机字体和颜色
        let randomColor = self.colo[Math.round(Math.random() * (self.colo.length - 1))];
        self.finde = (self.finde + 1) % self.fron.length;
        self.elBody.appendChild(ospan);
        ospan.className = String(classname);
        ospan.style.cssText = cssText + "-moz-user-select:none; -webkit - user - select: none; -ms - user - select: none; user - select:none; " //添加样式
        ospan.style.color = randomColor;
        ospan.innerHTML = randomFront;
    }
    //监听鼠标点击
    ClickFrontShow.prototype.listenMouse = function () {
        var self = this;
        document.onclick = function (e) {
            if (self.cls === 20) {
                self.cls = 0;
            } else {
                self.cls += 1;
            }
            //创建文字
            self.createFront(self.cls);
            let el = document.getElementsByClassName(self.cls)[0];
            //鼠标点击位置
            el.style.left = e.clientX + 'px';
            el.style.top = e.clientY + 'px';
            setTimeout(function () { //过时改变
                el.style.opacity = 0;
                el.style.top = el.offsetTop - 100 + 'px';
            }, 100);
            setTimeout(function () {//过时清除
                self.elBody.removeChild(el);
            }, 2000);
        }
    }
    //实例化
    var frontShow = new ClickFrontShow();
    //用户可在此传递参数，默认第一个参数是字体数组；
    //第二个参数是颜色数组，必须是数组类型！
    frontShow.init();



    //表单验证
    const btn1 = document.getElementById("btn_sub");
    var check = document.getElementById("form").onsubmit = function () {
        return checkUsername() && checkPassword() && checkEmail() &&
            checkRename() && checkTelphone();
    };
    document.getElementById("btn_sub").onclick = function () {
        if (!check) {
        } else {
            btn1.addEventListener('submit', function (e) {
                e.preventDefault();
                alert('注册成功');
            })
        }
    };
    document.getElementById("username").onblur = checkUsername;//失去焦点
    document.getElementById("password").onblur = checkPassword;
    document.getElementById("email").onblur = checkEmail;
    document.getElementById("name").onblur = checkRename;
    document.getElementById("tel").onblur = checkTelphone;
}
//验证用户名
function checkUsername() {
    var username = document.getElementById("username").value;
    var reg_username = /^\w{6,12}$/;
    var flag = reg_username.test(username);
    var s_username = document.getElementById("s_username");
    if (flag) {
        s_username.innerHTML = "<img width='35' height='25' />";
    } else {
        s_username.innerHTML = "用户名格式有误";
    }
    return flag;
}
//验证密码
function checkPassword() {
    var password = document.getElementById("password").value;
    var reg_password = /^\w{6,12}$/;
    var flag = reg_password.test(password);
    var s_password = document.getElementById("s_password");
    if (flag) {
        s_password.innerHTML = "<img width='35' height='25' />";
    } else {
        s_password.innerHTML = "密码格式有误";
    }
    return flag;
}
//校验 Email
function checkEmail() {
    var email = document.getElementById("email").value;
    reg_email = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/;
    var flag = reg_email.test(email);
    var s_email = document.getElementById("s_email");
    if (flag) {
        s_email.innerHTML = "";
    } else {
        s_email.innerHTML = "Email 格式有误";
    }
    return flag;
}
//校验真实姓名
function checkRename() {
    var rename = document.getElementById("name").value;
    var reg_rename = /^[\u4e00-\u9fa5]{2,4}$/;
    var flag = reg_rename.test(rename);
    var s_rename = document.getElementById("s_name");
    if (flag) {
        s_rename.innerHTML = "";
        16
    } else {
        s_rename.innerHTML = "真实姓名输入有误";
    }
    return flag;
}
//校验手机号
function checkTelphone() {
    var telphone = document.getElementById("tel").value;
    reg_telphone = /^((13[0-9])|(14[5,7])|(15[0-3,5-9])|(17[0,3,5-8])|(18[0-9])|166|198|199|(147))\d{8}$/;
    var flag = reg_telphone.test(telphone);
    var s_telphone = document.getElementById("s_tel");
    if (flag) {
        s_telphone.innerHTML = "";
    } else {
        s_telphone.innerHTML = "手机号输入有误";
    }
    return flag;
}
