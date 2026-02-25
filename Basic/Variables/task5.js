/*Task - String Concatenation Challenge
Create 4 variables to store: product name, price, quantity, and discount percentage
Calculate the final price: (price × quantity) - (discount percentage of total)
Create a formatted string: "Product: [name], Original Total: $[amount], Discount: $[discount], Final Price: $[final]"
Print the formatted string in console and in an alert */

var productName = "mashaear";
var price = 2000;
var quantity = 4;
var discountPercentage = 2;
var total = price * quantity;
var finalPrice = (discountPercentage / 100) * total;
var message =
  "productName is" +
  " " +
  productName +
  "Final price is" +
  " " +
  price +
  "Discount percentage " +
  " " +
  discountPercentage +
  "Final price" +
  " " +
  finalPrice;

console.log(message);
alert(message);
