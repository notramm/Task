
import React, { useState } from 'react';
function App() {
  const [count, setCount] = useState(0);

  //Now properly uses setCount (Bug #1)   
  const handleIncrement = () => {
    setCount((count) => count + 1); // FIXED: Using setCount
  };

  //Now subtracts instead of adding (Bug #2)
  const handleDecrement = () => {
    setCount((count) => count - 1); // FIXED: Using minus operator
  };

  //Now resets to 0 (Bug #3)
  const handleReset = () => {
    setCount(0); // FIXED: Resets to 0
  };

  return (
    <div className="counter-container">
      <div className="counter-card">
        <div className="counter-header">
          <h1>Fixed Counter</h1>
        </div>
        {/* Counter Display */}
        <div className="counter-display">
          <p className="counter-label">Current Count:</p>
          <p className="counter-value">{count}</p>
        </div>

        {/* FIXED: All buttons now have consistent width (Bug #4) */}
        <div className="counter-buttons">
          <button onClick={handleIncrement} className="btn btn-increment">
            + Increment
          </button>

          <button onClick={handleDecrement} className="btn btn-decrement">
            - Decrement
          </button>

          <button onClick={handleReset} className="btn btn-reset">
            🔄 Reset
          </button>
        </div>

        {/* Bug Fixes Explanation */}
        <div className="info-box success-box">
          <p className="info-title">✅ Bugs Fixed:</p>
          <ul className="bug-list">
            <li><strong>Bug #1:</strong> Increment now uses setCount() instead of direct assignment</li>
            <li><strong>Bug #2:</strong> Decrement now subtracts (count - 1) instead of adding</li>
            <li><strong>Bug #3:</strong> Reset now correctly sets to 0 instead of 10</li>
            <li><strong>Bug #4:</strong> All buttons now have consistent full width</li>
            <li><strong>Bug #5:</strong> Initial state is now 0 instead of 10</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;

/* 
===============================================
EXPLANATION OF BUGS AND FIXES:

BUG #1: State Not Updating on Increment
WRONG CODE:
const handleIncrement = () => {
  count = count + 1; // Direct assignment doesn't trigger re-render
};

CORRECT CODE:
const handleIncrement = () => {
  setCount(count + 1); // Must use setCount
};

BUG #2: Decrement Adding Instead of Subtracting
WRONG CODE:
const handleDecrement = () => {
  setCount(count + 1); // Using + instead of -
};

CORRECT CODE:
const handleDecrement = () => {
  setCount(count - 1); // Subtract to decrement
};

BUG #3: Reset to Wrong Value
WRONG CODE:
const handleReset = () => {
  setCount(10); // Should reset to initial value 0
};

CORRECT CODE:
const handleReset = () => {
  setCount(0); // Reset to 0
};

BUG #4: Layout Issue - Button Width
WRONG CODE:
<button className="btn btn-reset" style={{width: '50%'}}>

CORRECT CODE:
<button className="btn btn-reset">
(With CSS: .btn { width: 100%; })

BUG #5: Wrong Initial State
WRONG CODE:
const [count, setCount] = useState(10);

CORRECT CODE:
const [count, setCount] = useState(0);

===============================================
*/