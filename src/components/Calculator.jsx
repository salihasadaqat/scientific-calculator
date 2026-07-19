import React, { useState } from "react";
import Display from "./Display";
import Buttons from "./Buttons";

function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");

  return (
    <div className="calculator">

      <Display
        expression={expression}
        result={result}
      />

      <Buttons
        expression={expression}
        setExpression={setExpression}
        result={result}
        setResult={setResult}
      />

    </div>
  );
}

export default Calculator;