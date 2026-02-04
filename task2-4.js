{
let string = "I am learning programing to become a program";

let arryStr = string.split(" ");
let result = [];
for (let arry of arryStr){
    let capitalWord = arry[0].toUpperCase() + arry.slice(1);
    result.push(capitalWord);
}
console.log(result.join(" "));
};
//terminal:  I Am Learning Programing To Become A Program****
{

   // write find the longest word in a given string;;; 

// let string = "I am learning programing to become a program";
// let str = string.split(" ");
// let boroString = "";
// for (let singleStr of str){
//     if (singleStr.length > boroString.length){
//         boroString = singleStr


//     }
// }
// console.log("ai string er modde sobce boro word ta hosse  ==" boroString);
// terminal: programing
}

// write a function find the longest word in a given string;;;
{
function longestWordFind (string) {

    let strings = string.split(" ");

    let result = [];
    for (let str of strings) {
        if(str.length > result.length){
            result = str;
        }
    }
    return result;

}
let string = " i want to become a good webdeveloper & programmer also want to a a Engineer";
// let strings = string.split(" ");
let longestWord = longestWordFind(string);
console.log(longestWord);

//terminal: webdeveloper****

};

{

function fristLeterCapitalization (anyThing) {
    let string = anyThing.split(" ");

    let result = [];
    for (let str of string){
        let words = str[0].toUpperCase() + str.slice(1);
        result.push(words);
    }

    return result.join(" ");
} 


let anyString = "i want to become a computer engneer & now i am learnign to webdevelopment with programing hero platfrom, to become a joniyor developer"
let finalResult = fristLeterCapitalization (anyString);
console.log(finalResult);

/**I Want To Become A Computer Engneer & Now I Am Learnign To Webdevelopment With Programing Hero Platfrom, To 
Become A Joniyor Developer
 */

};