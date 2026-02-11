const result = document.getElementById("result");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let current = "0";
let prev = "";
let operator = null;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (!isNaN(value) || value === ".") {
      if (current === "0" && value !== ".") {
        current = value;
      } else if (value === "." && current.includes(".")) {
        return;
      } else {
        current += value;
      }
    }

    else if (["+", "−", "×", "÷"].includes(value)) {
      operator = value;
      prev = current;
      current = "0";
      history.textContent = `${prev} ${value}`;
    }

    else if (value === "=") {
      let calc;
      const a = Number(prev);
      const b = Number(current);

      switch (operator) {
        case "+": calc = a + b; break;
        case "−": calc = a - b; break;
        case "×": calc = a * b; break;
        case "÷": calc = b === 0 ? "Error" : a / b; break;
      }

      current = String(calc);
      history.textContent = "";
    }

    else if (value === "AC") {
      current = "0";
      prev = "";
      operator = null;
      history.textContent = "";
    }

    else if (value === "±") {
      current = String(Number(current) * -1);
    }

    else if (value === "%") {
      current = String(Number(current) / 100);
    }

    result.textContent = current;
  });
});