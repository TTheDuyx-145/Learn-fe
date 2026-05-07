// ôn bàn cũ
let a = [1,2,3,4,5,6,7,8,9,10];

const tong = a.reduce((total,item) => {
    return total + item;
});

console.log(tong);

const ev = a.every(item => {
    return item >= 0;
});
console.log(ev);

const so = a.some(item => {
    return item > 9;
});

console.log(so);

const fi = a.find(item => {
    return item == 9;
});

console.log(fi);

const fit = a.filter(item => {
    return item > 5;
})

console.log(fit);

const m = a.map(item => {
    return item > 5 ? "co" : "khong";
});

console.log(m);

// bài mới : BOM -> cac doi tuong lien quan den trinh duyet

// windown

let tab;
// mo tab moi
const openTab = () => {
    tab = window.open("https://tiin.vn/","_blank,width:1200, heigth:500, top: 200, left: 200");
};
// dong tab
const closeTab = () => { 
    tab = window.close();
};

// lay  dung dan trang hien tai 
let href = window.location.href;
console.log(href);


// lay chieu rong, cao cua man hinh dang dung 
let screenWidth = window.screen.width;
let screenHeight = window.screen.height;

setTimeout(() => {
    console.log(screenWidth);
    console.log(screenHeight);
}, 5000);

// load lai Web
const reLoad = () => {
    window.location.reload();
};

// Cookies
// + là dữ liệu - được lưu trữ - file text - nằm trong máy tính 
// + được lưu trữ ở dạng name=value

// setCookies
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

const login = () => {
    if(true) {
    // khoi tao
        // document.cookie =  'token=asdjkasjkdfhafkhkahsdkfj';
        setCookie("token", "asfkasfjaldsjfklasjf", 1);
    }
};

// get cookies
let allCookie = document.cookie;
console.log(allCookie);

function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return "";
}

let token = getCookie("token");
console.log(token);

// delete cookies 

function deleteCookie(name, path, domain) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=" + (path || "/") + (domain ? "; domain=" + domain : "");
} 





 









