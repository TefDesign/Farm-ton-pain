import React, { useState } from 'react';
import Calculator from './components/Calculator';
import Recipe from './components/Recipe';
import './index.css';

function App() {
  const [flourWeight, setFlourWeight] = useState('');
  const [leavenType, setLeavenType] = useState('levain');

  // Logic to determine if we show the split view
  const hasInput = flourWeight !== '' && parseFloat(flourWeight) > 0;

  return (
    <div className={`container ${hasInput ? 'split-view' : ''}`}>
      <Calculator 
        flourWeight={flourWeight} 
        setFlourWeight={setFlourWeight}
        leavenType={leavenType}
        setLeavenType={setLeavenType}
      />
      
      <Recipe 
        flourWeight={flourWeight}
        leavenType={leavenType}
      />
    </div>
  );
}

export default App;
