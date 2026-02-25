//1.Display current date and TIme

let currentDate = new Date().getDay();

var DayList = [
  "sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
console.log("todays date is :" + DayList[currentDate]);

let currentTime = new Date().getTime();
let currentHour = new Date().getHours();
let currentMinute = new Date().getMinutes();
let currentSecond = new Date().getSeconds();

let ampm = currentHour >= 12 ? "pm" : "am";

console.log(currentHour + ampm + ":" + currentMinute + ":" + currentSecond);
