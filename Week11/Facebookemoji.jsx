// Week 11 - Example 1: Class component to count Facebook emotions
// File name in the lab: Facebookemoji.js
// The component gets a "type" prop (Love, Like or happy) and shows the
// matching picture. Every click on the button adds 1 to the count.
// The pictures Love.png, like7.png and happy.png must be in the same
// src folder (from Moodle or your own emoji images).

import './App.css';
import React from 'react';
import like7 from './like7.png';
import Love from './Love.png';
import happy from './happy.png';

class FacebookEmojiCounter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { number: 0 };
    this.increment = this.increment.bind(this);
    this.pic = null;
    if (this.props.type === "Love")
      this.pic = Love;
    else if (this.props.type === "Like")
      this.pic = like7;
    else if (this.props.type === "happy")
      this.pic = happy;
  }

  increment() {
    this.setState((prevState) => {
      return { number: prevState.number + 1 };
    });
  }

  render() {
    return (
      <div>
        <h5>It is {this.state.number} {this.props.type}.</h5>
        <button onClick={this.increment}>
          <img src={this.pic} alt="" />
          <b>{this.state.number}</b>
        </button>
      </div>
    );
  }
}

export default FacebookEmojiCounter;
