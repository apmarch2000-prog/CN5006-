import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import FacebookEmojiCounter from "./Facebookemoji.jsx";
import ToggleMode from "./ToggleModeComponent.jsx";
import KeyPadComponent from "./Calculator.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="happy" />
    <ToggleMode />
    <hr />
    <KeyPadComponent />
  </StrictMode>
);
