// Week 11 / Week 12 calculator task - Button.js from the lab slides
// Button is a small functional component. It gets two props:
// label (the text on the button) and ClickHandle (the function to run).

import './Calculator.css';
import React from "react";

// Create our Button component as a functional component.
const Button = (props) => {
  return (
    <button className="ButtonStyle" value={props.label} onClick={props.ClickHandle}>
      {props.label}
    </button>
  );
};

// Export our button component.
export default Button;
