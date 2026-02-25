/*Create variables for birth year, current year, and birth month
Calculate age in years and months
Display: "You are [X] years and [Y] months old" in console
Create a button that shows this info in an alert */

var birthYear = 1999;
var currentYear = 2026;
var birthMonth = 3;
var currentMonth = new Date().getMonth() + 1;
var age = currentYear - birthYear;

var months = currentMonth - birthMonth;
if (months < 0) {
  age = age - 1;
  months = months + 12;
}

var message = "You are " + age + " years and " + months + " months old";
console.log(message);

function showAge() {
  var birthYear = 1999;
  var currentYear = 2026;
  var birthMonth = 3;
  var currentMonth = new Date().getMonth() + 1;

  var age = currentYear - birthYear;
  var months = currentMonth - birthMonth;

  if (months < 0) {
    age = age - 1;
    months = months + 12;
  }

  var message = "You are " + age + " years and " + months + " months old";
  console.log(message);
  alert(message);
}
