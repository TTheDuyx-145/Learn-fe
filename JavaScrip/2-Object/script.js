function Sum(a , b) {
    return a + b;
}

let kq = Sum(10,20)
console.log(kq);

// arguments 

function test() {
    for (const item of arguments) {
        console.log(item)
    }
}

let rs = test(10,20,30)

// Expresion function 

const check = function() {
    let sum= 0;
    for (const item of arguments) {
        sum += item;
    }
    return sum;
}

let kq1 = check(10,20,40,30);
console.log(kq1);

// Arrow Function 

const check1 = (...args) => {
    let sum= 0;
    for (const item of args) {
        sum += item;
    }
    return sum;
}

let kq2 = check1(10,40,30)
console.log(kq2);

// vd tong chan le 
var a = [1,2,3,4,5,6,7,8,9,10];
const chan = (args) => {
    let sumChan = 0;
    for(const item of args) {
        sumChan += item % 2 == 0 ? item: 0;
    }
    return sumChan;
}

let rs1 = chan(a);

console.log(rs1);

// vd bieu thuc 

const checkBT = (n) => {
    let rs = 0;
    for(let i = 1 ; i <= n; i++) {
        rs += i/n;
    }
    return rs;
}

let pr;

do {
    pr = prompt("nhap n");
    pr = parseInt(pr);
    let ketQua = pr > 0? checkBT(pr): "vui long nhap lai";
    console.log(ketQua);
}while(pr <= 0)

// try- catch 

