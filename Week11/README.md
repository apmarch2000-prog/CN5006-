# Week 11 - React Legacy Class Components + Calculator Assignment

Student: Anil Pariyar. Module: CN5006.
Deadline for the calculator assignment: 4 January 2027 (10 marks).

## What the lab asked
Learn React class components:
- What a class component is, and how it is different from a functional component.
- What state is, what a constructor is, and how render() works.
- Example 1: a class component that counts Facebook emotions (like, love, happy).
- Task 2: a class component that toggles the emoji picture on every click.
- Assignment (10 marks): a Mathematical Function Calculator with digit
  buttons 0-9, operator buttons + - * / and an = button. The user enters
  two numbers, picks the operation, and the result is shown on the screen.
  (The lab slides also show this calculator as the Week 12 optional task,
  with the files Calculator.js, Button.js and Calculator.css.)

## Files
- `Facebookemoji.jsx` - Example 1. Class `FacebookEmojiCounter` extends
  React.Component. The constructor sets state { number: 0 }, binds the
  increment function, and picks the picture from the `type` prop.
  increment() uses setState with prevState to add 1. render() shows the
  button with the picture and the count.
- `ToggleModeComponent.jsx` - Task 2. Class `ToggleMode`. State holds the
  current picture. Toggle_Mode() checks prevState.pic and changes happy
  to sad or sad to happy with setState.
- `Calculator.jsx` - the assignment calculator (KeyPadComponent). It
  holds the screen text in state (text1). ClickHandle reads the button
  value: C clears the screen, = works out the sum, CE removes the last
  character, and any other button adds its value to the screen text.
- `Button.jsx` - one calculator button. It is a functional component and
  gets `label` and `ClickHandle` as props.
- `Calculator.css` - styles for the calculator and the buttons.
- `main.jsx` - shows all the components on one page.

Note: Facebookemoji.jsx needs Love.png, like7.png and happy.png, and
ToggleModeComponent.jsx needs sad.png and happy.png, in the same src
folder. Add these emoji pictures from Moodle (or use your own).

## Class component vs functional component (simple)
- A class component is written with `class Name extends React.Component`
  and must have a render() method.
- State is kept in `this.state`, which is set in the constructor.
- State is changed with `this.setState(...)`. We never change this.state
  directly.
- Props are read with `this.props`, for example this.props.type.
- Event handlers must be bound in the constructor, for example
  `this.increment = this.increment.bind(this);`
- A functional component is just a function. It uses hooks like useState
  instead of this.state. It has no render() method and no constructor.

## Steps I took to build the calculator
1. Created a new React app with Vite.
2. Made Button.jsx, one reusable button component.
3. Made Calculator.jsx with the screen and the rows of buttons.
4. Every button calls the same ClickHandle function, so the calculator
   code stays short.
5. Put the calculator in main.jsx and ran the app with npm run dev.

## Code breakdown
Button.jsx: it returns one button element. The text on the button is
props.label, the value is also props.label, and onClick is
props.ClickHandle. So the parent decides what each button does.

Calculator.jsx: useState keeps the text shown on the screen. When a
button is clicked, ClickHandle looks at e.target.value. For a digit or
operator it adds the value to the text. For "=" it evaluates the text
and shows the answer. For "C" it clears the text. The buttons are placed
in rows: ( CE ) C, then 1 2 3 +, 4 5 6 -, 7 8 9 *, and . 0 = /.

## How to run
```
npm create vite@latest my-app -- --template react
cd my-app
npm install
```
Copy the files into the src folder, add the emoji pictures, then:
```
npm run dev
```

## Screenshots still needed (Anil must capture these himself)
- The Facebook emoji counters after clicking (counts visible).
- The toggle component showing happy, then sad after a click.
- The calculator showing a sum typed in, for example 12 + 8.
- The calculator showing the result after pressing = (20).
- One more calculation for subtraction, multiplication or division.
