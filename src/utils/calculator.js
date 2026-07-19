import { evaluate } from "mathjs";

export const calculate = (expression) => {
  try {
    if (!expression || expression.trim() === "") {
      return "0";
    }

    let exp = expression;

    // Operators
    exp = exp.replace(/×/g, "*");
    exp = exp.replace(/÷/g, "/");

    // Constants
    exp = exp.replace(/π/g, "pi");

    // Square root
    exp = exp.replace(/√/g, "sqrt");

    // Natural Log
    exp = exp.replace(/ln\(/g, "log(");

    // Base-10 Log
    exp = exp.replace(/log\(/g, "log10(");

    // Percentage
    exp = exp.replace(/(\d+)%/g, "($1/100)");

    // Square
    exp = exp.replace(/\)\^2/g, ")^2");

    // Factorial
    exp = exp.replace(/(\d+)!/g, "factorial($1)");

    const result = evaluate(exp);

    if (result === undefined || result === null) {
      return "Error";
    }

    return result.toString();

  } catch (err) {
    return "Error";
  }
};