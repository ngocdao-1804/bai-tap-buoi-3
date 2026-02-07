//Bai su dung switch case và tháng có 30 & 31 ngày
let month = 3;
let year = 2026;
switch(month){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log(` tháng ${month} có 31 ngày `);
        break;
    case 4:
    case 6:
    case 9:
    case 11:
        console.log(`tháng  ${month} có 30 ngày `);
        break;
    case 2: 
        if (year%4===0 && year%100 !==0) {
            console.log(` tháng 2 có 29 ngày`)
        }
        else {
            console.log(` tháng 2 có 28 ngày`)
        }
        break;
    default:{
        console.log(`tháng không hợp lệ `)
    }
}

//Bai isFinished có kiểu Boolean
let isFinished = false;
if(isFinished=== true) {
    console.log(`Đã xong việc, có thể nghỉ ngơi `)
}
else{
    console.log (` Chưa xong việc cần tiếp tục`)
}


//Bai 2:Toán tử 3 ngôi & Leapyear
let isLeapYear = false;
if (isLeapYear === true) {
    console.log(` tháng 2 có 29 ngày`)
}
else{
    console.log (`tháng 2 có 28 ngày`)
}