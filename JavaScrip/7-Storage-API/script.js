const input = document.querySelector('#input');
const buttonSend = document.querySelector('#send');
const result = document.querySelector('#result');
const buttonClear = document.querySelector("#clear-item");
const buttonUp = document.querySelector("#up");
const buttonClearAll = document.querySelector('#clear-all');

// localStorage : luu vinh vien tru khi tu xoa nhat ky trinh duyet
// setItem(key, value)
buttonSend.addEventListener("click", () =>{
    const name = input.name;
    const value = input.value;
    if(value) {
        localStorage.setItem(name, value);
        // getItem(key)
        const getEmailValue = localStorage.getItem('email');
        result.innerHTML = getEmailValue;
    }
})

// removeItem(key)
buttonClear.addEventListener('click', () => {
    localStorage.removeItem('email');
    result.innerHTML = '';
})
// Clear() : xoa toan bo
let count = 0;
buttonUp.addEventListener('click', () => {
    localStorage.setItem(`key${count}`, `value${count}`)
    count++;
})
buttonClearAll.addEventListener('click', () => {
    localStorage.clear();
})

// key coi nhu mot mang
console.log(localStorage.key(0));


// -------------------------------------------------------------------------------------------------------------
// session Storage : luu theo phien
// cac phuon thuc gion voi localStorage

// closure : mot ham ben trong mot ham khac