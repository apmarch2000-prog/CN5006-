import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import FacebookEmojiCounter from './Facebookemoji.jsx'
import ToggleMode from './ToggleModeComponent.jsx'
import Calculator from './Calculator.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <h2>Week 11 - Class Components</h2>
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="happy" />
    <ToggleMode />
    <h3>Mathematical Function Calculator</h3>
    <Calculator />
  </React.StrictMode>,
)
