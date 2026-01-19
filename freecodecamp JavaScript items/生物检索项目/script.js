const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");
const skillName = document.getElementById("skill-name");
const skillDescription = document.getElementById("skill-description");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

//清除输入
const cleanOutput = () => {
    creatureName.textContent = "";
    creatureId.textContent = "";
    weight.textContent = "";
    height.textContent = "";
    types.innerHTML = "";
    skillName.textContent = "";
    skillDescription.textContent = "";
    hp.textContent = "";
    attack.textContent = "";
    defense.textContent = "";
    specialAttack.textContent = "";
    specialDefense.textContent = "";
    speed.textContent = "";
}
//点击搜索事件
searchButton.addEventListener("click", async () => {
    const searchValue = searchInput.value.trim();
    if (!searchValue) {
        alert("请输入再进行查询");
        return;
    }
    const url = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${searchValue}`;
console.log(url);
        
    try {
        //查找stats数组里面对应name的对象提取数据
        const findBaseStat = (name) => {
           const finedEle = data.stats.find(item => item.name === name);
            if (!finedEle) {
                alert(`未找到${name}base`);
                return null;
            } else {
                return finedEle.base_stat;
            }
        }
        //列出types数组里面的元素
        const typesArr = [];
        const getTypesEle = () => {
            typesArr.length = 0
            data.types.forEach((ele) => {
                const result = `<span class="${ele.name} types">${ele.name}</span>`;
                typesArr.push(result);
            })
            return typesArr.join("");
        }

        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        //给输出页面赋值
        creatureName.textContent = data.name;
        creatureId.textContent = `#${data.id}`;
        weight.textContent = `Weight: ${data.weight}`;
        height.textContent =`Height: ${data.height}`;
        types.innerHTML = getTypesEle();
        skillName.textContent = data.special.name;
        skillDescription.textContent = data.special.description;
        hp.textContent = findBaseStat("hp");
        attack.textContent = findBaseStat("attack");
        defense.textContent = findBaseStat("defense");
        specialAttack.textContent = findBaseStat("special-attack");
        specialDefense.textContent = findBaseStat("special-defense");
        speed.textContent = findBaseStat("speed");
    } catch (error) {
        alert("Creature not found");
        cleanOutput();
    }
})