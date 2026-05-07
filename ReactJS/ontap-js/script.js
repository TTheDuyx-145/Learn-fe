// tham so mac dinh
const sum = (a = 0,b = 0) => {
    a = a || 0;
    b = b || 0;
    return a + b;
}

console.log(sum(10));

// -------------------------------------------------------------------------------------------------------------
// Spread syntax
const arr1 = [1,2,3];
const arr2 = [4,5,6];
const arr3 = [...arr1, ...arr2]

console.log(...arr1);
console.log(...arr3);

// let infor = {
//     fullname: "NVA",
//     address: "123-lehongphong",
// }


// -------------------------------------------------------------------------------------------------------------
// rest parameters : dung trong function -> nhung tham so khong
// khong duoc khai bao trong mot function

const check = (a,b,...nb) => {
    console.log(nb);
    
    return a + b;
}

console.log(check(1,2,3,4,5,6));

// -------------------------------------------------------------------------------------------------------------
// Destructuring 
// pha vo cau truc cho phep su dung cac gia tri ph/tu cua array or object
// moi lan lay gia tri se ngan hon
let infor = {
    fullname: "NVA",
    address: "123-lehongphong",
} || {};

const {fullname, address } = infor;

console.log(fullname, address);







