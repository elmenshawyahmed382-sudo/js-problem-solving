// Question 1: Personalized Greeting
function question1() {
  var name = "Ahmed";
  var age = Number("20");
  var currentYear = 2026;
  var birthYear = currentYear - age;

  console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
}

// Question 2: Currency Converter (USD=47.22, EUR=54.35, GBP=61.95)
function question2() {
  var egp = Number("1000");

  var usd = egp / 47.22;
  var eur = egp / 54.35;
  var gbp = egp / 61.95;

  console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");
}

// Question 3: Even or Odd Checker
function question3() {
  var num = Number("24");

  if (num % 2 === 0) {
    console.log(num + " is an even number");
  } else {
    console.log(num + " is an odd number");
  }
}

// Question 4: Time of Day Greeting
function question4() {
  var hour = 14;

  if (hour <= 11) {
    console.log("Good morning!");
  } else if (hour <= 17) {
    console.log("Good afternoon!");
  } else {
    console.log("Good evening!");
  }
}

// Question 5: Average Score Calculator (pass >= 50)
function question5() {
  var score1 = Number("60");
  var score2 = Number("70");
  var score3 = Number("55");

  var average = (score1 + score2 + score3) / 3;

  if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
  } else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
  }
}

// Question 6: Get two numbers and an operator (+,-,*,/), perform calculation and display result
function question6() {
  var num1 = Number("10");
  var num2 = Number("5");
  var operator = "+";

  switch (operator) {
    case "+":
      console.log(num1 + " + " + num2 + " = " + (num1 + num2));
      break;
    case "-":
      console.log(num1 + " - " + num2 + " = " + (num1 - num2));
      break;
    case "*":
      console.log(num1 + " * " + num2 + " = " + (num1 * num2));
      break;
    case "/":
      console.log(num1 + " / " + num2 + " = " + (num1 / num2));
      break;
    default:
      console.log("Invalid operator");
  }
}

// Question 7: Multiplication Table
function question7() {
  var num = Number("7");

  for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
  }
}

// Question 8: Even Numbers Printer
function question8() {
  var result = "";

  for (var i = 2; i <= 10; i += 2) {
    result += i;
  }

  console.log(result);
}

// Question 9: Factorial Calculator
function question9() {
  var result = 1;

  for (var i = 1; i <= 5; i++) {
    result = result * i;
  }

  console.log(result);
}

// Question 10: Smallest Integer Finder
function question10() {
  var n = 1;

  while (n * n <= 50) {
    n++;
  }

  console.log(n);
}

// Question 11: Value Swapper (without a third variable)
function question11() {
  var num1 = Number("5");
  var num2 = Number("10");

  num1 = num1 + num2;
  num2 = num1 - num2;
  num1 = num1 - num2;

  console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
}

// Question 12: Movie Access Checker
function question12() {
  var age = Number("16");
  var ticket = "yes";
  var hasTicket = ticket === "yes";

  if (age >= 18 || hasTicket) {
    console.log("Access granted: true");
  } else {
    console.log("Access granted: false");
  }
}

// Question 13: Largest Number Finder (nested if)
function question13() {
  var a = Number("45");
  var b = Number("67");
  var c = Number("23");

  if (a > b) {
    if (a > c) {
      console.log("Largest number is: " + a);
    } else {
      console.log("Largest number is: " + c);
    }
  } else {
    if (b > c) {
      console.log("Largest number is: " + b);
    } else {
      console.log("Largest number is: " + c);
    }
  }
}

// Question 14: Salary Calculator (overtime after 40 hours = 1.5x rate)
function question14() {
  var hours = Number("45");
  var rate = Number("20");
  var regular;
  var overtime;

  if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
  } else {
    regular = hours * rate;
    overtime = 0;
  }

  var total = regular + overtime;
  console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
}

// Question 15: BMI Calculator
function question15() {
  var weight = Number("70");
  var height = Number("1.75");

  var bmi = weight / (height * height);
  var category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  console.log("BMI: " + bmi.toFixed(2) + " - " + category);
}

// Question 16: Shopping Cart Total (tax 10%, discount 5% if amount > 100)
function question16() {
  var amount = Number("120");

  var tax = amount * 0.1;
  var discount = 0;

  if (amount > 100) {
    discount = amount * 0.05;
  }

  var finalPrice = amount + tax - discount;
  console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
}

// Question 17: ATM Simulator (1: Balance, 2: Withdraw, 3: Deposit)
function question17() {
  var operation = "2";
  var amount = Number("100");
  var currentBalance = 500;

  switch (operation) {
    case "1":
      console.log("Your balance is: $" + currentBalance);
      break;
    case "2":
      if (amount > currentBalance) {
        console.log("Insufficient balance");
      } else {
        currentBalance = currentBalance - amount;
        console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
      }
      break;
    case "3":
      currentBalance = currentBalance + amount;
      console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
      break;
    default:
      console.log("Invalid operation");
  }
}

// Question 18: FizzBuzz
function question18() {
  for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

// Question 19: Star Pattern Printer (left triangle)
function question19() {
  var rows = Number("5");

  for (var i = 1; i <= rows; i++) {
    var line = "";
    for (var j = 1; j <= i; j++) {
      line += "*";
    }
    console.log(line);
  }
}

// Question 20: Sum of Digits
function question20() {
  var num = "123";
  var sum = 0;

  for (var i = 0; i < num.length; i++) {
    sum += Number(num[i]);
  }

  console.log("Sum of digits: " + sum);
}

// Calls (comment out any question you don't want to run)
question1();
question2();
question3();
question4();
question5();
question6();
question7();
question8();
question9();
question10();
question11();
question12();
question13();
question14();
question15();
question16();
question17();
question18();
question19();
question20();