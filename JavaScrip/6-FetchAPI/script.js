import { tong } from "./helpers/tong.js";
import { checksoduong } from "./helpers/checksodung.js";
import { checkchanle } from "./helpers/checkchanle.js";
import { fetchAPI } from "./fetchAPI.js";

// callBacks (goi lai)
// mot ham duoc chuyen duoi dang doi so cua mot ham khac

tong(10,20,checksoduong);
tong(10,25,checkchanle);

// -------------------------------------------------------------------------------------------------------------
// Promise
// giai quyet van de callback hell
// callback hell : nhieu ham long nhau

var n = 10;

// khoi tao
var promise = new Promise((resolve, reject) => {
    return n != undefined && n != null ? resolve(n) : reject(n);
})
promise
    .then((success) => {
        console.log(success);
        return success;
    })
    .then((success2) => {
        console.log(success2 + 20);
        return success2 + 20;
    })
    .then((success3) => {
        console.log(success3 + 30);
    })
    .catch ((error) => {
        console.log("loi: " + error);
        
    })
    .finally(() => {
        console.log("luon chay vao");
    })
// 3 trang thai
// + Pending : dang chay
// + Fulfilled : da chay xong
// + Rejected : bi loi

// promise.all : giup tat ca cac promise thuc thi song song
let a = 10;
let b = 20;
let c = 30;
let d = 40;
let e = 50;
let f = 60;
let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(a + b);
    },2000)
});
let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(c + d);
    },4000)
});
let promise3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(e + f);
    },6000)
});

Promise.all([promise1,promise2,promise3])
    .then(([promise1,promise2,promise3])=> {
        console.log(promise1 + promise2 + promise3);
        
    })
    .catch((error) => {
        console.log(error);
        
    })
    .finally(() => {
        console.log("luon vao day");
        
    })

// -------------------------------------------------------------------------------------------------------------
// Fetch API
// duoc dung de goi len tren "sever" thong qua 1 API de lay du lieu tu tren sever tra ve
// api don gian la 1 url de fe - giao tiep voi be

// Get Quotes
fetch("http://localhost:3000/quotes")
    // json to js
    .then(ressponse => ressponse.json())
    // tra ve data js
    .then(data => {
        let htmls = "";
        data.forEach(item => {
            htmls += `
                <div class="inner-list">${item.quote}</div>
            `;
        });
        console.log(htmls);
        const divList = document.querySelector("#list");
        console.log(divList);
        divList.innerHTML = htmls;
    })


// -------------------------------------------------------------------------------------------------------------
// Async/ Await
// la mot tinh nang cu js lam vc voi ham bat dong bo

// Async bien mot ham thanh promise
// Await : doi den khi promise et thuc va tra ve ket qua
const fetchAPIAA = async (url) => {
    const response = await fetch(url);
    const result = await response.json();
    return result;
}

const test = fetchAPIAA("https://dummyjson.com/quotes");
console.log(test);

