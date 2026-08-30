
import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);

  const handleNumber = (number) => {
    if (display === "0" || waitingForNumber) {
      setDisplay(number);
      setWaitingForNumber(false);
    } else {
      setDisplay(display + number);
    }
  };

  const handleDecimal = () => {
    if (waitingForNumber) {
      setDisplay("0.");
      setWaitingForNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (firstNumber === null) {
      setFirstNumber(inputValue);
    } else if (operator) {
      const result = calculate(firstNumber, inputValue, operator);

      setDisplay(String(result));
      setFirstNumber(result);
    }

    setOperator(nextOperator);
    setWaitingForNumber(true);

    // Show expression
    setExpression(`${inputValue} ${nextOperator}`);
  };

  const calculate = (num1, num2, op) => {
    if (op === "+") {
      return num1 + num2;
    }

    if (op === "-") {
      return num1 - num2;
    }

    if (op === "*") {
      return num1 * num2;
    }

    if (op === "/") {
      if (num2 === 0) {
        return "Error";
      }
      return num1 / num2;
    }

    return num2;
  };

  const handleEqual = () => {
    if (operator === null || firstNumber === null) {
      return;
    }

    const secondNumber = parseFloat(display);
    const result = calculate(firstNumber, secondNumber, operator);

    // Show complete expression
    setExpression(`${firstNumber} ${operator} ${secondNumber}`);

    setDisplay(String(result));
    setFirstNumber(null);
    setOperator(null);
    setWaitingForNumber(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setExpression("");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForNumber(false);
  };

  return (
    <div className="calculator">
      <h1>Calculator</h1>

      {/* Expression */}
      <div className="expression">
        {expression}
      </div>

      <input
        type="text"
        value={display}
        readOnly
      />

      <div className="buttons">

        <button onClick={handleClear}>C</button>
        <button onClick={() => handleOperator("/")}>/</button>
        <button onClick={() => handleOperator("*")}>*</button>
        <button onClick={() => handleOperator("-")}>-</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button onClick={handleEqual}>=</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button onClick={() => handleNumber("0")}>0</button>

        <button onClick={handleDecimal}>.</button>

      </div>
    </div>
  );
}

export default App;

