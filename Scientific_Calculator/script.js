const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let displayValue = "";
let evalValue = "";

function toRadians(deg) {
  return deg * (Math.PI / 180);
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.innerText;

    if (val === "AC") {
      displayValue = "";
      evalValue = "";
      display.innerText = "0";
      return;
    }

    if (val === "DEL") {
      displayValue = displayValue.slice(0, -1);
      evalValue = evalValue.slice(0, -1);
      display.innerText = displayValue || "0";
      return;
    }

    if (val === "=") {
    try {
    // Auto-close missing brackets
     let openBrackets =
      (evalValue.match(/\(/g) || []).length -
      (evalValue.match(/\)/g) || []).length;

     while (openBrackets > 0) {
      evalValue += ")";
      openBrackets--;
    }

    const result = eval(evalValue);
    displayValue = result.toString();
    evalValue = result.toString();
    display.innerText = displayValue;
  } catch {
    display.innerText = "Error";
    displayValue = "";
    evalValue = "";
  }
  return;
}


    // Scientific mappings
    if (val === "sin") {
      displayValue += "sin(";
      evalValue += "Math.sin(toRadians(";
    } 
    else if (val === "cos") {
      displayValue += "cos(";
      evalValue += "Math.cos(toRadians(";
    } 
    else if (val === "tan") {
      displayValue += "tan(";
      evalValue += "Math.tan(toRadians(";
    } 
    else if (val === "log") {
      displayValue += "log(";
      evalValue += "Math.log10(";
    } 
    else if (val === "ln") {
      displayValue += "ln(";
      evalValue += "Math.log(";
    } 
    else if (val === "√") {
      displayValue += "√(";
      evalValue += "Math.sqrt(";
    } 
    else if (val === "π") {
      displayValue += "π";
      evalValue += "Math.PI";
    } 
    else {
      displayValue += val;
      evalValue += val;
    }

    display.innerText = displayValue;
  });
});

