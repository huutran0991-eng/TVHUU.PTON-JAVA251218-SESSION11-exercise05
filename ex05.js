let weight = prompt("Nhập cân nặng (kg):");
let height = prompt("Nhập chiều cao (m):");

let bmi = weight / (height * height);

let phanLoai = "";

if(bmi < 18.5){
    phanLoai = "Gầy";
}
else if(bmi < 25){
    phanLoai = "Bình thường";
}
else if(bmi < 30){
    phanLoai = "Thừa cân";
}
else if(bmi < 35){
    phanLoai = "Béo phì độ I";
}
else if(bmi < 40){
    phanLoai = "Béo phì độ II";
}
else{
    phanLoai = "Béo phì độ III";
}

alert("BMI của bạn là: " + bmi.toFixed(1) + "\nPhân loại: " + phanLoai);


