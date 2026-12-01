# Ex04 Simple Calculator - React Project
## Date:01/12/2026
## Name : BRINDHA A R
## Reg No :212225040050

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
## app.js
```
import Calculator from './Calculator';

function App() {
  return <Calculator />;
}
export default App;
```
## cal.js
```
import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [text, setText] = useState('');

  return (
    <div className="box">
      <input value={text} readOnly placeholder="0" />
      <div className="buttons">
        <button onClick={() => setText(text + '7')}>7</button>
        <button onClick={() => setText(text + '8')}>8</button>
        <button onClick={() => setText(text + '9')}>9</button>
        <button onClick={() => setText(text + '/')}>/</button>

        <button onClick={() => setText(text + '4')}>4</button>
        <button onClick={() => setText(text + '5')}>5</button>
        <button onClick={() => setText(text + '6')}>6</button>
        <button onClick={() => setText(text + '*')}>*</button>

        <button onClick={() => setText(text + '1')}>1</button>
        <button onClick={() => setText(text + '2')}>2</button>
        <button onClick={() => setText(text + '3')}>3</button>
        <button onClick={() => setText(text + '-')}>-</button>

        <button onClick={() => setText('')}>C</button>
        <button onClick={() => setText(text + '0')}>0</button>
        <button onClick={() => setText(eval(text).toString())}>=</button>
        <button onClick={() => setText(text + '+')}>+</button>
      </div>
    </div>
  );
}
export default Calculator;
```
## cal.css
```
.box {
  width: 220px;
  margin: 50px auto;
  padding: 15px;
  background: black;
  border-radius: 10px;
}
input {
  width: 90%;
  height: 40px;
  font-size: 20px;
  margin-bottom: 10px;
  text-align: right;
}
.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
button {
  height: 45px;
  font-size: 18px;
  background: orange;
  color: white;
  border: none;
  border-radius: 5px;
}
```


## OUTPUT
<img width="645" height="617" alt="image" src="https://github.com/user-attachments/assets/a28326ee-0437-43a7-8956-bc41436a3158" />



## RESULT
The program for developing a simple calculator in React.js is executed successfully.
