import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "aos/dist/aos.css"; // import AOS CSS

import AOS from "aos";

AOS.init({
  duration: 1000, // animation duration
  easing: "ease-in-out", // easing function
  once: true, // animate only once
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
