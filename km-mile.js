//12 inch 1 feet
//just inch ber korar niyom

function inchTofeet (inch){
    const feet = inch/12;
    return feet;
}

let nahidHeight = 67;
const height = inchTofeet(nahidHeight);
console.log(height);

//terminal: 5.666666666666667



// feet + inch reasult **********ber korar niyom
{
function inchTofeetWithInch (inch){
    const feet = inch/12;
    const justFeet = parseInt(feet);
    const remainInch = inch % 12;
    const feetWithInch = justFeet + ' feet ' + remainInch + ' inch ';
    return feetWithInch;
}

let nahidHeight = 67;
const height = inchTofeetWithInch(nahidHeight);
console.log(height);

}

{

function mileToKilometer (mile){
    const kilo = mile * 1.60934;
    return kilo;
}
const kilo =mileToKilometer(50);
console.log( "mile To kilometer convert = ", kilo);

}