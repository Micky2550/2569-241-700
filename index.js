// string number boolean 
let name1 = "John Doe";
let age = 30;
let surname = "Jane Smith";
const PI = 3.14;

console.log("Name:", name1);
console.log("Age:", age);
console.log("PI:", PI);
/*
+ คือ การบวก
- คือ การลบ
* คือ การคูณ
/ คือ การหาร
% คือ การหารเอาเศษ
*/

let a = "5"
let b = "10"
let c = a + b

console.log("name + surname:", name1 + " " + surname);
console.log(c);

/**
    == คือ เท่ากับ
    != คือ ไม่เท่ากับ
    > คือ มากกว่า
    < คือ น้อยกว่า
    >= คือ มากกว่าหรือเท่ากับ
    <= คือ น้อยกว่าหรือเท่ากับ
*/

let num1 = 10
let num2 = 20

let total = num1 + num2

console.log(total);0

//if condition
if (num1 > num2) {
    console.log("num1 is greater than num2 naka");
}

let num3 = 100
let num4 = 20
if (num3<num4){
    console.log ("num3 is less than num4");
}

let score = 50
if (score >= 90){
    console.log("Grade A");
} else if (score >= 80){
    console.log("Grade B");
} else if (score >= 70){
    console.log("Grade C");
} else if (score >= 60){
    console.log("Grade D");
} else {
    console.log("Grade F");
}