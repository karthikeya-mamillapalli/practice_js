/* Create 2 variable num1 assign value = 1122, num2 == 3344
show both varible in alert popup
after alert now replace value of num1 with num2 & num2 with num1
now show updated value in alert again */

var num1 = 1122;
var num2 = 3344;
alert(num1 + " " + num2);

var temp = num1;
var num1 = num2;
var num2 = temp;
alert(num1 + " " + num2);
