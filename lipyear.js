
//** 1.those year that is not divisible by 100 and if the year is divisible by 4: then it will be a leap year
// 2. if the year is divisible by 400, then it is a leap year 
// 3. else it is not a leap year **/



function lipYearCount (lipYear){
    if(lipYear % 100 !== 0 && lipYear % 4 ==0) {
        return "This year is a LipeYear";

    }
    else if (lipYear % 100 === 0 && lipYear % 400 ===0 ) {
        return "This year is a LopeYear";
    }
    else {
        return "Not a LipeYear ";
    }
}
// let year =2077;
let reasult = lipYearCount(2052);
let reasult1 = lipYearCount(2024);
let reasult2 = lipYearCount(2019);
console.log(reasult, reasult1, reasult2);

//terminal:  This year is a LipeYear This year is a LipeYear Not a LipeYear 