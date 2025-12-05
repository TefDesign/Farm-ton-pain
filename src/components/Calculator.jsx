import React from 'react';

const Calculator = ({ flourWeight, setFlourWeight, leavenType, setLeavenType }) => {
  const calculateIngredients = () => {
    const weight = parseFloat(flourWeight) || 0;
    return {
      water: Math.round(weight * 0.6),
      salt: Math.round(weight * 0.03),
      leaven: leavenType === 'levain' ? Math.round(weight * 0.20) : Math.round(weight * 0.03)
    };
  };

  const ingredients = calculateIngredients();

  return (
    <div className="input-section">
      <div className="title">Farm ton pain 🍞</div>
      
      <div className="input-group">
        <label htmlFor="flour-input">Poids de la farine (g)</label>
        <input
          id="flour-input"
          type="number"
          placeholder="Ex: 500"
          value={flourWeight}
          onChange={(e) => setFlourWeight(e.target.value)}
          autoFocus
        />
      </div>

      <div className="toggle-group">
        <button
          className={`toggle-btn ${leavenType === 'levain' ? 'active' : ''}`}
          onClick={() => setLeavenType('levain')}
        >
          Levain (20%)
        </button>
        <button
          className={`toggle-btn ${leavenType === 'levure' ? 'active' : ''}`}
          onClick={() => setLeavenType('levure')}
        >
          Levure (3%)
        </button>
      </div>

      {flourWeight > 0 && (
        <div className="results">
          <div className="result-item">
            <span>Farine:</span>
            <span>{flourWeight}g</span>
          </div>
          <div className="result-item">
            <span>Eau:</span>
            <span>{ingredients.water}g</span>
          </div>
          <div className="result-item">
            <span>Sel:</span>
            <span>{ingredients.salt}g</span>
          </div>
          <div className="result-item">
            <span>{leavenType === 'levain' ? 'Levain' : 'Levure'}:</span>
            <span>{ingredients.leaven}g</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calculator;
