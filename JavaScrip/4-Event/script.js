// DOM document
console.log(document);

// element
//  lay theo id
var element = document.getElementById('idName');
element.classList.add("addClassNew");

// lay theo tag name : tra ve 1 ds cac object
var e = document.getElementsByTagName("tagName");

// lay theo class: tra ve mot ds cac object
var ec = document.getElementsByClassName("className");
 
 [...ec].forEach(item =>  {
    item.classList.add("test2");
    item.classList.remove("test");
 });

//  querySelector
let active = document.querySelector(".test .bytest .form");

const el = document.querySelectorAll(".item .box");
[...el].forEach(item => {
    item.classList.add("test");
});

// -------------------------------------------------------------------------------------------------------------
// DOM HTML : lay noi dung ben trong
let eh = document.querySelector('.test').innerHTML;
eh.innerHTML = "What's going on?";

// chinh sua thuoc tinh 
const list = document.querySelectorAll('.product-item');

[...list].forEach(item => {
    // getAttrubute
    const dataId = item.getAttribute('data-id');

    // setAttribute 
    item.setAttribute('data-category','234')
});

// -------------------------------------------------------------------------------------------------------------
// DOM CSS
const cs = document.querySelector(".test").style.color = "red";

// -------------------------------------------------------------------------------------------------------------
// DOM Events (Quan trong)
// lang nghe mot sk - tac dong - len doi tuong html
// bat duoc sk -> thuc thi mot chuong trinh

// cu phap:
// element.eventname = function() {
//  code
// }

// onblur : click ra ngoai
const inputName = document.querySelector("#inputName");

inputName.onblur = () => {
    inputName.value = inputName.value.toUpperCase();
    // console.log(inputName.value);    
};

// onfocus : click vao

inputName.focus = () => {
    inputName.classList.add("check1");
};

// onkeydown and onkeyup

inputName.onkeydown = () => {
    console.log("onkeydown")
};


// onclick
const buttonMenu = document.querySelector("#buttonMenu");
const buttonClose = document.querySelector("#buttonClose");
const menu = document.querySelector("#menu");

buttonMenu.onclick = () => {
    menu.classList.add("show");
};

buttonClose.onclick = () => {
    menu.classList.remove("show");
};

// onchange 
const color = document.querySelector("#color");
color.onchange = () => {
    let colorValue = color.value;
    console.log(colorValue);
};

// -------------------------------------------------------------------------------------------------------------
// DOM Events Listener
// goi duoc nhieu su kien
// huy bo duoc lang nghe sk

// cu phap :
// element.addEventListener("eventname", (e) => {
//          code
// });

// note : bo di chu on

const ham1 = () => {
    console.log('viec  1');
};

const ham2 = () => {
    console.log('viec  2');
};

const button = document.querySelector("#buton");

// them su kien
button.addEventListener("click", ham1());

// gia su sau 5s xoa
setTimeout(()=> {
    // xoa sk
    button.removeEventListener("click", ham1());
}, 5000);

// -------------------------------------------------------------------------------------------------------------
// DOM Navigation
//  quan ly - thao tac voi cac the HTML
//  moi quan he cha- con mid cac the HTML

const childOne = document.querySelector("#child-one");

// lay duoc elment cha
const parent = childOne.parentNode;

// lay duoc cac element con
const childNodes = childOne.childNodes;

// lay element dau tien sau no 
const firstElementChild = childOne.firstElementChild;

// lay element cuoi  cung
const lastElementChild = childOne.lastElementChild;

// tra ve element cung cap sau no
const nextElementSibling = childOne.nextElementSibling;

// tra ve element cung cap truoc no
const previousElementSibling = childOne.previousElementSibling;

// -------------------------------------------------------------------------------------------------------------
// DOM Nodes
//  them - sua - xoa mot element

// tao mot Node moi hoan toan va khong lien toi nhung the trong HTLM
const createNewElement = document.createElement("div");

// tao mot text Node
const createTextNode = document.createTextNode("Noi dung");

// appendChild ()
// them Element vao vtri cuoi cung 
createNewElement.appendChild(createTextNode);

// insertBefore() 
// them mot node vao dang truoc mot node
createNewElement.insertBefore(createTextNode);

// removeChild()
// xoa mot node ra khoi node hien tai

// replaceChild()
// thay the mot node con bang mot node khac
const createTextNode1 = document.createTextNode("Noi dung");
createNewElement.replaceChild(createTextNode1, createTextNode);




