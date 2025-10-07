/*
1-
var num = prompt("Enter a number:");
console.log(num);
*/

/*
2-
var num = prompt("Enter a number:");
if (num % 3 == 0 && num % 4 == 0) {
  console.log("Yes");
} else {
  console.log("No");
}
*/

/*
3-
var a = prompt("Enter first number:");
var b = prompt("Enter second number:");
if (a > b) {
  console.log(a);
} else {
  console.log(b);
}
*/

/*
4-
var num = prompt("Enter a number:");
if (num < 0) {
  console.log("negative");
} else {
  console.log("positive");
}
*/

/*
5-
var x = prompt("Enter First number: ");
var y = prompt("Enter Second number: ");
var z = prompt("Enter Third number: ");

var max = x;
var min = x;

if (y > max && y > z) {
  max = y;
} else if (z > max && z > y) {
  max = z;
} else {
  max = x;
}
if (y < min && y < z) {
  min = y;
} else if (z < min && z < y) {
  min = z;
} else {
  min = x;
}

console.log("max element = " + max);
console.log("min element = " + min);
*/

/*
6,7-
var x = prompt(" Enter a number: ");
if (x % 2 == 0) {
  console.log("This number is even");
} else {
  console.log("This number is odd");
}
*/

/*
8-
var char = prompt("Enter a character: ");
if (
  char == "a" ||
  char == "e" ||
  char == "i" ||
  char == "o" ||
  char == "u" ||
  char == "A" ||
  char == "E" ||
  char == "I" ||
  char == "O" ||
  char == "U"
) {
  console.log("vowel");
} else {
  console.log("Consonant");
}
*/

/*
9-
var x = prompt(" Enter a number: ");
var result = "";
for (var i = 1; i <= x; i++) {
  result += i;
  if (i < x) {
    result += ", ";
  }
}

console.log(result);
*/

/*
10-
var x = prompt(" Enter a number: ");
var result = "";
for (var i = 1; i <= 12; i++) {
  result += x * i;
  if (i < 12) {
    result += " ";
  }
}
console.log(result);
*/

/*
11-
var x = prompt(" Enter a number: ");
var result = "";
for (var i = 1; i <= x; i++) {
  if (i % 2 == 0) {
    result += i + " ";
  }
  if (i % 2 == 0 && i == x) {
    result += i;
  }
}
console.log(result);
*/

/*
12-
var x = prompt(" Enter First number: ");
var y = prompt(" Enter Second number: ");
var result = 1;
for (var i = 1; i <= y; i++) {
  result *= x;
}

console.log(result);
*/

/*
12(2)----------- result 1 :
var mark1 = Number(prompt("Enter marks of subject 1: "));
var mark2 = Number(prompt("Enter marks of subject 2: "));
var mark3 = Number(prompt("Enter marks of subject 3: "));
var mark4 = Number(prompt("Enter marks of subject 4: "));
var mark5 = Number(prompt("Enter marks of subject 5: "));
var TotalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
var average = TotalMarks / 5;
var percentage = average;
console.log("Total marks = " + TotalMarks);
console.log("Average Marks = " + average);
console.log("Percentage = " + percentage + "%");

----------- result 2 :

var TotalMarks = 0;

for (var i = 1; i <= 5; i++) {
  var mark = Number(prompt("Enter marks of subject " + i + ":"));
  TotalMarks += mark;
}

var average = TotalMarks / 5;
var percentage = average; // Assuming each subject is out of 100

console.log("Total Marks = " + TotalMarks);
console.log("Average Marks = " + average);
console.log("Percentage = " + percentage + "%");

*/

/*
13-15------------

(if case) ========

var month = Number(prompt("Enter month number:"));
var days = 0;

if (
  month === 1 ||
  month === 3 ||
  month === 5 ||
  month === 7 ||
  month === 8 ||
  month === 10 ||
  month === 12
) {
  days = 31;
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
  days = 30;
} else if (month === 2) {
  days = 28;
} else {
  console.log("Invalid month number!");
}

if (days > 0) {
  console.log("Days in Month: " + days);
}


=====================================================

(switch case) ========

var month = Number(prompt("Enter month number:"));
var days = 0;

switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    days = 31;
    break;

  case 4:
  case 6:
  case 9:
  case 11:
    days = 30;
    break;

  case 2:
    days = 28;
    break;

  default:
    console.log("Invalid month number!");
    break;
}

if (days > 0) {
  console.log("Days in Month: " + days);
}

*/

/* 
14-
var physics = Number(prompt("Enter Physics marks:"));
var chemistry = Number(prompt("Enter Chemistry marks:"));
var biology = Number(prompt("Enter Biology marks:"));
var math = Number(prompt("Enter Mathematics marks:"));
var computer = Number(prompt("Enter Computer marks:"));

var total = physics + chemistry + biology + math + computer;
var percentage = (total / 500) * 100;
console.log("percentage = " + percentage + "%");

if (percentage >= 90) {
  console.log("Grade A");
} else if (percentage >= 80) {
  console.log("Grade B");
} else if (percentage >= 70) {
  console.log("Grade C");
} else if (percentage >= 60) {
  console.log("Grade D");
} else if (percentage >= 40) {
  console.log("Grade E");
} else {
  console.log("Grade F");
}
*/

/* 
16-
var char = prompt("Enter a character:");

switch (char) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
  case "A":
  case "E":
  case "I":
  case "O":
  case "U":
    console.log("vowel");
    break;
  default:
    console.log("Consonant");
}
*/

/* 
17-
var x = Number(prompt("Enter first number:"));
var y = Number(prompt("Enter second number:"));

switch (true) {
  case x > y:
    console.log("Maximum is: " + x);
    break;
  case y > x:
    console.log("Maximum is: " + y);
    break;
  default:
    console.log("Both numbers are equal");
}
*/

/* 
18-
var num = Number(prompt("Enter a number:"));

switch (num % 2) {
  case 0:
    console.log("Even number");
    break;
  case 1:
  case -1:
    console.log("Odd number");
    break;
}
*/

/* 
19-
var num = Number(prompt("Enter a number:"));

switch (true) {
  case num > 0:
    console.log("Positive number");
    break;
  case num < 0:
    console.log("Negative number");
    break;
  case num === 0:
    console.log("Zero");
    break;
}
*/



/*20-*/
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /, %):");
var result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;

  case "-":
    result = num1 - num2;
    break;

  case "*":
    result = num1 * num2;
    break;

  case "/":
    result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
    break;

  case "%":
    if (num2 === 0) {
      result = "Error: Cannot find modulus with zero.";
    } else {
      result = num1 % num2;
    }
    break;

  default:
    result = "Invalid operator.";
}

console.log("Result: " + result);