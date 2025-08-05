// Counter.js
import React, { useState } from 'react';

const Counter = ({ initialValue = 0, step = 1 }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    setCount(prev => prev + step);
  };

  const decrement = () => {
    setCount(prev => Math.max(0, prev - step));
    // setCount(prev => prev - step < 0 ? 0 : prev - step);
  };

  const reset = () => {
    setCount(initialValue);
  };

  return (
    <div className="counter">
      <h2>Counter: {count}</h2>
      <div className="button-group">
        <button onClick={increment} data-testid="increment-btn">
          + {step}
        </button>
        <button 
          onClick={decrement} 
          disabled={count === 0}
          data-testid="decrement-btn"
        >
          - {step}
        </button>
        <button onClick={reset} data-testid="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;