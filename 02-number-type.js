let number;

function numberType(number) {
  if (number < 0) {
    console.log("Given number is Negative");
  } else if (number > 0) {
    console.log("Given number is positive");
  } else {
    console.log("Given number is 0, please provide a valid number");
  }
}

numberType(0);
