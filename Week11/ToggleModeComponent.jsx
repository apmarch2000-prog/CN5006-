// Week 11 - Task 2: Class component that toggles the emoji
// File name in the lab: ToggleModeComponent.js
// The button starts with the happy picture. Every click changes the
// picture: happy -> sad -> happy -> sad ...
// The pictures sad.png and happy.png must be in the same src folder.

import './App.css';
import React from 'react';
import sad from './sad.png';
import happy from './happy.png';

class ToggleMode extends React.Component {
  constructor(props) {
    super(props);
    this.state = { pic: happy };
    this.Toggle_Mode = this.Toggle_Mode.bind(this);
  }

  Toggle_Mode() {
    this.setState((prevState) => {
      if (prevState.pic === sad) {
        this.mode = "happy";
        return { pic: happy };
      } else if (prevState.pic === happy) {
        this.mode = "sad";
        return { pic: sad };
      }
    });
  }

  render() {
    return (
      <div>
        <h3>This is output of Task2: {this.mode}</h3>
        <button onClick={this.Toggle_Mode}>
          <img src={this.state.pic} alt="" />
        </button>
      </div>
    );
  }
}

export default ToggleMode;
