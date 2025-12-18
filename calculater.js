function calculate(operator) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultField = document.getElementById("result");

  if (isNaN(num1) || isNaN(num2)) {
    resultField.value = "Enter both numbers";
    return;
  }

  let result;

  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
      break;
    case '%':
      result = (num1 / 100) * num2;
      break;
    default:
      result = "Invalid operation";
  }

  resultField.value = result;
}

function resetCalc() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").value = "";
}
