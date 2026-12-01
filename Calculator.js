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