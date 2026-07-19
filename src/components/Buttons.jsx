import React from "react";
import { calculate } from "../utils/calculator";

function Buttons({
  expression,
  setExpression,
  result,
  setResult,
}) {

  const buttons = [
    "C", "⌫", "(", ")",

    "sin", "cos", "tan", "√",

    "log", "ln", "π", "e",

    "7", "8", "9", "÷",

    "4", "5", "6", "×",

    "1", "2", "3", "-",

    "0", ".", "%", "+",

    "x²", "^", "!", "="
  ];

  const handleClick = (btn) => {

    switch (btn) {

      case "=":
        setResult(calculate(expression));
        break;

      case "C":
        setExpression("");
        setResult("0");
        break;

      case "⌫":
        setExpression(expression.slice(0, -1));
        break;

      case "×":
        setExpression(expression + "*");
        break;

      case "÷":
        setExpression(expression + "/");
        break;

      case "π":
        setExpression(expression + "pi");
        break;

      case "e":
        setExpression(expression + "e");
        break;

      case "√":
        setExpression(expression + "sqrt(");
        break;

      case "sin":
      case "cos":
      case "tan":
      case "log":
      case "ln":
        setExpression(expression + btn + "(");
        break;

      case "x²":
        setExpression("(" + expression + ")^2");
        break;

      case "%":
        setExpression(expression + "%");
        break;

      case "!":
        setExpression(expression + "!");
        break;

      default:
        setExpression(expression + btn);

    }

  };

  const getClass = (btn) => {

    if (btn === "=")
      return "btn btn-success";

    if (btn === "C")
      return "btn btn-danger";

    if (btn === "⌫")
      return "btn btn-warning";

    if (
      ["+", "-", "*", "/", "×", "÷", "^"].includes(btn)
    )
      return "btn btn-dark";

    if (
      ["sin", "cos", "tan", "log", "ln", "√", "π", "e", "x²", "%", "!"].includes(btn)
    )
      return "btn btn-info";

    return "btn btn-primary";
  };

  return (

    <div className="buttons">

      {buttons.map((btn) => (

        <button
          key={btn}
          className={getClass(btn)}
          onClick={() => handleClick(btn)}
        >
          {btn}
        </button>

      ))}

    </div>

  );

}

export default Buttons;