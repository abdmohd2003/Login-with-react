import React from "react";
import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router";
import { BrowserRouter } from "react-router-dom";
import App from "../src/App";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
