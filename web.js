// // CHAPTER # 05
// // QUESTION # 01

let num1 =+ prompt("enter first number to add");
let num2 =+ prompt("enter second number to add");
let sum = num1 + num2;

document.write(`the sum of ${ num1 } and ${num2} is ${ sum } <br>` );



// CHAPTER # 05
// QUESTION # 01 (2)

let numb1 =+ prompt("enter first number to subtract");
let numb2 =+ prompt("enter second number to subtract");
let sub = numb1 - numb2;

document.write(`subtraction of ${numb1} & ${numb2} is ${sub} <br>`)

// CHAPTER # 05
// QUESTION # 01 (3)

let no1 =+ prompt("enter number for multiplication")
let no2 =+ prompt("enter second number for multipliation");
let multiply = no1 * no2;

document.write(`multiplication of ${no1} & ${no2} is ${multiply} <br>`)

// CHAPTER # 05
// QUESTION # 01 (4)

let divide1 =+ prompt("enter first number to divide");
let divide2 =+ prompt ("enter second number to divide");
let divide = divide1 / divide2;

document.write(` division of ${divide1} & ${divide2} is ${divide} <br>`);

// CHAPTER # 05
// QUESTION # 01 (5)

let mod1 =+ prompt("enter a number");
let mod2 =+prompt ("enter a sec number ");
let modules = mod1 % mod2;

document.write(`modules of ${mod1} &  ${mod2} is ${modules}<br><br>`);


// CHAPTER # 05
// QUESTION # 03

let num = 10;
document.write(`Value after variable declaration is: ${num}<br>`)

let initial = 5;
document.write(`Initial value: ${initial} <br>`);

let increment = initial + 1 ;
document.write(`Value after increment is: ${increment}<br>`);

let add = increment + 7 ;
document.write(`Value after addition is: ${add}<br>`);

let decrement = add - 1 ;
document.write(`Value after decrement is: ${decrement}<br>`);

let reminder = decrement % 3 ;
document.write(`The remainder is : ${reminder}<br><br>`);

// CHAPTER # 05
// QUESTION # 04

let ticket = 600
let tickets = 600 * 5

document.write(`Total cost to buy 5 tickets to a movie is ${tickets}PKR <br><br>`);

// CHAPTER # 05
// QUESTION # 05
 
let table = 4
document.write("<h2>Table of 4 :</h2>");
for(let i = 1; i <= 10 ; i++){
 document.write(`${4} x ${i} = ${table * i} <br>`)  ; 
}
// CHAPTER # 05
// QUESTION # 06

let temp = 28;
let fahrenheit = (temp * 9/5) + 32;

document.write(`<br>${temp}C is ${fahrenheit}F <br>`);


let fahren = 70
let celcius = (fahren - 32) * 5/9;

document.write(`${fahren}F is ${celcius}C <br><br>`);

// CHAPTER # 05
// QUESTION # 07
 
document.write("<h2>SHOPPING CART</h2>")
// item 1 price & quantity........
let item1 = 650;
let quantity1 = 3;

document.write(`price of item  1 is ${item1}.<br>
    Quanity of item 1 is ${quantity1}. <br>`);

    // item 2 price & quantity.......

let item2 = 100;
let quantity2 = 7;

document.write(`Price of item 2 is ${item2}.<br>
    Quanity of item 2 is ${quantity2}. <br>`)

    // shipping charges......
    let ship = 100;
    document.write(`Shipping Charges ${ship}.`);

// total price.......
    let total = (650 * 3) +  (100 * 7) + 100;
    document.write("<h3>Total cost of your order is " +  total + "</h3><br>");


    // CHAPTER # 05
    // QUESTION # 08

document.write("<h3>MARKS SHEET</h3>")
    let marks = 980;
    let obtained = 804;

    let percentage = (804 / 980) * 100 ;

    document.write(`Total Marks : ${marks}<br>
        Marks Obtained : ${obtained}<br>
        Percentage : ${percentage} <br><br>`);


    // CHAPTER # 05
    // QUESTION # 09

 let totalpkr = (10 * 284) + (25 * 75);
document.write("<h4> Total currency in PKR : " + totalpkr +  "</h4>");

    // CHAPTER # 05
    // QUESTION # 10

    let initialNum = 5;
    let all = ((initialNum + 5) * 10 ) / 2 ;

    document.write(`The final result is ${all}<br><br>`);


       // CHAPTER # 05
       // QUESTION # 11  

document.write("<h3>AGE CALCULATOR</h3>")
       let year = 2025;
       let birthyear = 2006;
       let age = year - birthyear;

       document.write(`Current Year ; ${year}<br>
        Birth Year : ${birthyear}<br>
        Your Age : ${age}<br><br>`);
 
       // CHAPTER # 05
       // QUESTION # 12

document.write("<h3>THE GEOMETRIZIER</h3>")
    let radius = 20;
    let circumference = 2 * 3.142 * radius;
    let area = 3.142 * radius * radius;

    document.write(`Radius of a circle : ${20}<br>
         The circumference is : ${circumference}<br>
         The area is :  ${area}`);



       // CHAPTER # 05
       // QUESTION # 13

       document.write("<h3>THE LIFETIME SUPPLY CALCULATOR</h3>");
       let favsnack = "lays";
       let currentage = 15;
       let maximum = 65;
       let perday = 3;
       let calculate = ( maximum - currentage ) * perday ;

     
    document.write(`Favourite snack : ${favsnack}<br>
        Current age : ${currentage}<br>
        Estimated maximum age : ${maximum}<br>
        Amount of snacks per day : ${perday}<br>
    You will need ${calculate} to last you until the ripe old age of ${maximum}.`
    )

       


