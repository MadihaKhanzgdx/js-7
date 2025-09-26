//  q1
// function showDateTime() {
//     var now = new Date()
//     console.log(now)
// }
// showDateTime()

// q2
// function greet(firstName, lastName) {
//   var fullName = firstName + " " + lastName;
//   console.log("Hello " + fullName );
// }

// greet("Ali", "Khan");

// q3
// function addNumbers(){
//     var num1 = +prompt("Enter a Number")
//     var num2 = +prompt("Enter a Number")
//     var sum = num1 + num2;
//     return sum
// }
// var result = addNumbers();
// console.log("The sum is: " + result)


// q5
// function square(num) {
//   return num * num;
// }

// document.write("Square of 6 is: " + square(6));

// q6
// function counting(start, end) {
//   for (var i = start; i <= end; i++) {
//     document.write(i + "<br>");
//   }
// }

// counting(1, 20);

// q7
// function isPalindrome(str) {
//   var reversed = str.split("").reverse().join("");
//   return str === reversed;
// }

// document.write("madam is palindrome? " + isPalindrome("madam"));

// q8
// function removeVowels(sentence) {
//   return sentence.replace(/[aeiouAEIOU]/g, "");
// }

// document.write(removeVowels("Hello World"));

// q9
// function toMeters(km) {
//   return km * 1000;
// }

// function toFeet(km) {
//   return km * 3280.84;
// }

// function toInches(km) {
//   return km * 39370.1;
// }

// function toCentimeters(km) {
//   return km * 100000;
// }

// var distance = 5; // km
// document.write("Meters: " + toMeters(distance) + "<br>");
// document.write("Feet: " + toFeet(distance) + "<br>");
// document.write("Inches: " + toInches(distance) + "<br>");
// document.write("Centimeters: " + toCentimeters(distance));

// q10
// function overtimePay(hoursWorked) {
//   if (hoursWorked > 40) {
//     var overtimeHours = hoursWorked - 40;
//     return overtimeHours * 12;
//   } else {
//     return 0;
//   }
// }

// document.write("Overtime pay for 45 hours: Rs. " + overtimePay(45));

// q11
// in html file
// Q12
// in html file

// Q13
// function deleteRow(btn) {
//   var row = btn.parentNode.parentNode; // button ka row
//   row.parentNode.removeChild(row);
// }