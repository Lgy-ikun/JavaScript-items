let price = 3.26;
let cid = [
            ['PENNY', 1.01],
            ['NICKEL', 2.05],
            ['DIME', 3.1],
            ['QUARTER', 4.25],
            ['ONE', 90],
            ['FIVE', 55],
            ['TEN', 20],
            ['TWENTY', 60],
            ['ONE HUNDRED', 100]
        ];

       
const cashInput = document.getElementById('cash');
const purchaseBtn = document.getElementById('purchase-btn');
const changeDueEl = document.getElementById('change-due');
const totalEl = document.getElementById('total');
const drawerEl = document.getElementById('drawer-change');
const changeDueArr = [];
const denominations = [
    ['ONE HUNDRED', 100],
    ['TWENTY', 20],
    ['TEN', 10],
    ['FIVE', 5],
    ['ONE', 1],
    ['QUARTER', 0.25],
    ['DIME', 0.1],
    ['NICKEL', 0.05],
    ['PENNY', 0.01]
];
//页面初始化total
totalEl.textContent=`Total: $${price}`;
//初始化抽屉
function start() {
    drawerEl.innerHTML = "";
    cid.forEach((ele) => {
    drawerEl.innerHTML += `${ele[0]}: $${ele[1]}</br>`
})
}
start();
//点击购买，处理购买时事件
purchaseBtn.addEventListener("click", () => {
    changeDueArr.length = 0;

    const cash = parseFloat(cashInput.value);
    //重置找零状态
    changeDueEl.textContent = '';
    if (isNaN(cash)){
        alert("请输入现金");
        return;
    }
    //支付金额小于商品价格
    if (cash < price) {
        alert("Customer does not have enough money to purchase the item");
        return;
    }
    //支付金额等于价格，无需找零
    if (cash === price) {
        changeDueEl.textContent = "No change due - customer paid with exact cash"
        return;
    }
    //计算找零余额
    let change = Math.round((cash - price) * 100) / 100;
    //支付金额大于价格，需要找零分情况：1.抽屉金额能够找零2.抽屉的全部金额等于需要找零的金额3.抽屉的钱不够找零
    //计算cid数组抽屉里面的总额
    let allCash = Math.round(cid.reduce((sum, [_, value]) => {return sum + value}, 0) * 100) / 100
    //3.不够找零花钱
    if (allCash < change) {
        changeDueEl.textContent = "Status: INSUFFICIENT_FUNDS";
        return;
    }

    //1.抽屉的余额大于找零的金额(但是不一定能找，如果要找0.5，只剩一张一块就找不了，需要找)
    denominations.forEach(([name, value]) => {
        const cidEle = cid.find(ele => ele[0] === name);
        if (change < value || cidEle[1] === 0) {
            return;
        }
        const time = Math.floor(change / value);
        const all = time * value > cidEle[1] ? cidEle[1] : time * value;
        changeDueArr.push([name, all]);
        cidEle[1] = Math.round((cidEle[1] - all) * 100) / 100;
        change = Math.round((change - all) * 100) / 100;
    })
    let changeDueElResult = changeDueArr.map((ele) => 
        `${ele[0]}: $${ele[1]}</p></br>`
    ).join("");

    if (change !== 0) {
        changeDueEl.textContent =  "Status: INSUFFICIENT_FUNDS";
        return;
    } 

    const remainingCash = Math.round(cid.reduce((sum, [_, val]) => sum + val, 0) * 100) / 100;
    if (remainingCash === 0) {
        changeDueEl.innerHTML = `<p>Status: CLOSED</p></br>${changeDueElResult}`;
        start();
        return;
        
    }
    
    changeDueEl.innerHTML = `<p>Status: OPEN</p></br>${changeDueElResult}` ;
    start();
})