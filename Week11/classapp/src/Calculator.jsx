// Week 11 - Assignment: Mathematical Function Calculator (10 marks)
// Also shown in the lab slides as Calculator.js / KeyPadComponent.
// Buttons for digits 0-9, operators + - * / and the = button.
// The user builds a sum on the screen and = shows the result.
// C clears the screen, CE clears the last entry style key from the slides.

import './Calculator.css';
import React from "react";
import Button from "./Button.jsx";
import { useState } from "react";

function KeyPadComponent(props) {
  const [text1, setText] = useState("");

  const ClickHandle = (e) => {
    if (e.target.value === "C") {
      setText("");
    } else if (e.target.value === "=") {
      try {
        setText(String(eval(text1)));
      } catch (err) {
        setText("Error");
      }
    } else if (e.target.value === "CE") {
      setText(text1.slice(0, -1));
    } else {
      setText(text1 + e.target.value);
    }
  };

  return (
    <div className="Calculator">
      <div className="screen-row">
        <input type="text" readOnly value={text1} />
      </div>
      <div>
        <div>
          <Button label="(" ClickHandle={ClickHandle} />
          <Button label="CE" ClickHandle={ClickHandle} />
          <Button label=")" ClickHandle={ClickHandle} />
          <Button label="C" ClickHandle={ClickHandle} />
        </div>
        <div>
          <Button label="1" ClickHandle={ClickHandle} />
          <Button label="2" ClickHandle={ClickHandle} />
          <Button label="3" ClickHandle={ClickHandle} />
          <Button label="+" ClickHandle={ClickHandle} />
        </div>
        <div>
          <Button label="4" ClickHandle={ClickHandle} />
          <Button label="5" ClickHandle={ClickHandle} />
          <Button label="6" ClickHandle={ClickHandle} />
          <Button label="-" ClickHandle={ClickHandle} />
        </div>
        <div>
          <Button label="7" ClickHandle={ClickHandle} />
          <Button label="8" ClickHandle={ClickHandle} />
          <Button label="9" ClickHandle={ClickHandle} />
          <Button label="*" ClickHandle={ClickHandle} />
        </div>
        <div>
          <Button label="." ClickHandle={ClickHandle} />
          <Button label="0" ClickHandle={ClickHandle} />
          <Button label="=" ClickHandle={ClickHandle} />
          <Button label="/" ClickHandle={ClickHandle} />
        </div>
      </div>
    </div>
  );
}

export default KeyPadComponent;
