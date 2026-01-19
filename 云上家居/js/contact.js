window.onload = function () {
    var hobbys = document.getElementsByName("product");
    //获取所有复选框对象
    var chooseAllElt = document.getElementById("chooseAll");
    //获取全选框对象
    chooseAllElt.onclick = function () {
        //点击全选框时，将所有复选框选上
        for (var i = 0; i < hobbys.length; i++) {
            hobbys[i].checked = chooseAllElt.checked;
        }
    }
    10
    11
    //下面所有复选框选中后，全选框被选中
    for (var i = 0; i < hobbys.length; i++) {
        hobbys[i].onclick = function () {
            var flag = true; //flag 控制全选按钮是否被选中
            // 每次点击下面的复选框都要循环检测别的复选框被全选
            for (var i = 0; i < hobbys.length; i++) {
                if (!hobbys[i].checked) {
                    flag = false;
                    break;
                }
            }
            chooseAllElt.checked = flag;//全选框选中
        }
    }
}
var textArea = document.getElementById("textArea").focus();
var objTip = document.getElementById('tip')

var chackTextarea = function (obj, num, objTip) {
    setInterval(function () { //启动定时器
        var newvalue = obj.value.replace(/[^\x00-\xff]/g, "**");
        //过滤字符
        if (newvalue.length >= 0) {
            if (newvalue.length > num) {
                objTip.innerHTML = " 已 超 出 <em>"
                    + parseInt((newvalue.length - num) / 2) + "</em>个字!";
                objTip.style.color = "#F00";
                document.getElementById("button").disabled = "disabled";
            } else {
                objTip.innerHTML = " 你 还 能 输 入 <em>" + parseInt((num - newvalue.length) / 2) + "</em>个字!";
                objTip.style.color = "#588905";
                document.getElementById("button").disabled = "";
            }
        } else {
            document.getElementById("button").disabled = "disabled";
        }
    }, 100)
}
chackTextarea(document.getElementById("textArea"), 200, objTip);

var btn = document.getElementById('button')

btn.onclick = function(){
    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    if(name=='' || phone==''){
        alert('请填写您的信息！')
    }else{
        alert('提交成功，稍后我们将安排工作人员与您取得联系')
    }
    
}