let inForUser = {
    fullName: " Nguyen Van A",
    email:"nguyenvana@gmail.com"
}

inForUser.phone = "0123456789";
inForUser["address"] = "123-abc"
console.log(inForUser);
console.log(inForUser["address"]);

delete inForUser.phone;

// array

// forEach : duyet mang
var numBer=[1,2,3,4,5,6,7,8,9,10];
let tong = 0;
numBer.forEach(function(item, index, array){
    tong += item;

})

console.log(tong);

// every : tra ve true khi tat ca phan tu trong mang thoa man 
// dieu kien nao do  nguoc lai tra ve false

const monHoc = [
    {
        mon: "Toan",
        diem: 8.9
    },
    {
        mon: "Van",
        diem: 8
    },
    {
        mon: "Tieng Anh",
        diem: 8
    },
    {
        mon: "Tieng Anh",
        diem: 5.6
    },
    {
        mon: "Tieng Anh",
        diem: 10
    }
];

const hocSinhGioi = monHoc.every(function(item, index, array) {
    return item.diem >= 8;
});

console.log(hocSinhGioi);

// some : tra ve true neu 1 ptu thoa man dieu kien
// nguoc lai tra ve false

const hocSinhKha = monHoc.some(function(item, index, array) {
    return item.diem > 8;
});

console.log(hocSinhKha);

// find : tim ban ghi dung voi dieu kien va tra ra ban ghi do
// neu co nhieu ban ghi  chi tra ra ban ghi tim thay dau tien

const xemDiemTin = monHoc.find(function(item, index, array) {
    return item.mon == "Tieng Anh";
});

console.log(xemDiemTin);

// filter : giong find nhung tra ve cac item dang tim thay vi 1

const xemMonHoc = monHoc.filter(function(item){
    return item.mon == "Tieng Anh";
});

if(xemMonHoc){
    console.log("Day la danhs sanh:\n", xemMonHoc.forEach(function(item, index, array){
        console.log(item.mon,item.diem);
    }));
}

// Map  dueyt quya cac ptu cua mang, tra ve mot mag moi giong voi mang cu nhung
// nhung co the dung cau lenh return

const hocLuc = monHoc.map(item => {
    return {
        mon: item.mon,
        rs: item.diem >= 8 ? "Gioi" : "Trung binh - Kha"
    }
});

console.log(hocLuc);

// reduce : tra ve mot ket qua tinh toan

const trungBM = monHoc.reduce((total, item) => {
    return total + item.diem/monHoc.length;
}, 0);

console.log(trungBM);
