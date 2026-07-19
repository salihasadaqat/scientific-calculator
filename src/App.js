import React from "react";
import Calculator from "./components/Calculator";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div className="app-bg">

      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-7 col-md-9 col-sm-12">

            <Calculator />

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;