import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./estilos.css";

const arrancar = (previo) => ReactDOM.createRoot(document.getElementById("root")).render(<React.StrictMode><App previo={previo} /></React.StrictMode>);
const hot = window.claude?.hot;
hot?.ready ? hot.ready(arrancar) : arrancar(hot?.data);
