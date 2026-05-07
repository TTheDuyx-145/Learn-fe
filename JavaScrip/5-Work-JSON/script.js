// Scope : pham vi
// pham vi truy cap global and local

const a = 10; 
const solve = () => {
    let b = 20;
    console.log(a);
    console.log(b);
};
solve();
// console.log(b);

// -------------------------------------------------------------------------------------------------------------
//  Hoisting 
// su dung 1 bien xong moi can khai bao bien do
console.log(b);
var b = 10;
// nhu kieu 
var c;
console.log(c);
c = 10;

// -> let voi const thi se bao loi neu khong khai bao truoc (ko co tinh hoisting)

// -------------------------------------------------------------------------------------------------------------
// Strict Mode
// che do nghiem ngat bat buoc phai tuan thu cac quy tac do jscipt dua ra

// // Strict Mode toan cuc khai bao ben ngoai cung
// "use strict";

// // Strict Mode cuc bo 
// const check = () => {
//     "use strict";
// }

// -------------------------------------------------------------------------------------------------------------
// tu khoa this
// -> this tro ve doi tuong no dang thuoc ve

const button = document.querySelector("#button");

button.addEventListener("click", function() {
    console.log(this);
});
// -> this se tra ve doi tuong truoc dau cham cu the o th nay la button

// this trong object
// tuong tu
let info = {
    fullName: "NVA",
    age: 18,
    email: 'nva123@gmail.com',
    getFullName: function() {
        console.log(this.fullName);
    }
};
info.getFullName();

// -------------------------------------------------------------------------------------------------------------
// Modules
// la mot file jscript binh thuong -> code ben trong phuc vu cho y nghia ten file 
// tai su dung nhieu

// khai bao -> export
export const checkOne = () => {
    console.log("khai bao");
}

// su dung -> import
import {checkOne} from "script.js";

// -------------------------------------------------------------------------------------------------------------
// JSON
// la mot dinh dang du lieu dang chuoi
// chi cho phep dang du lieu : number,string, boolean, array, object, null
// khong cho phep: function, date, undefined

let inforUser = {
    fullName: "N V B",
    age: 19,
    email: "nvb123@gmail.com"
};

let inforUserJSON = `
    {
    "fullName": "N V B",
    "age": 19,
    "email": "nvb123@gmail.com"
    }
`;

// chuyen JSOM -> JS
let inforUserJSONtoJS = JSON.parse(inforUserJSON);
console.log(inforUserJSONtoJS);
// chuyen JS -> JSON
let inforUserJStoJSON = JSON.stringify(inforUser);
console.log(inforUserJStoJSON);

let jsonNumber = `3`;
let jsonNumbertoJS = JSON.parse(jsonNumber);
console.log(jsonNumbertoJS);

let jsonArray = [
    {
        name: "N V A",
        age: 20,
        email: "nva@gmail.com"
    },
    {
        name: "N V B",
        age: 21,
        email: "nvb@gmail.com"
    },
    {
        name: "N V C",
        age: 22,
        email: "nvc@gmail.com"
    }
];

let jsonArraytoJSON = JSON.stringify(jsonArray);
let jsonArrays = JSON.parse(jsonArraytoJSON);

let htmls = "";
const userInfor = document.querySelector("#user-infor");
jsonArrays.forEach(item => {
    htmls += `
        <div class="user-item">
                <div class="name">${item.name}</div>
                <div class="email">${item.email}</div>
        </div>
    `;
});

userInfor.innerHTML = htmls;


















