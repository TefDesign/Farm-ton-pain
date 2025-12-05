import React from 'react';

const Recipe = ({ flourWeight, leavenType }) => {
  const weight = parseFloat(flourWeight) || 0;
  
  // Calculate specific values for the text
  const water = Math.round(weight * 0.6);
  const ingredient = leavenType === 'levain' ? 'le levain' : 'la levure';
  const salt = Math.round(weight * 0.03);

  return (
    <div className="recipe-section">
      <h2>La Recette</h2>
      <ul className="recipe-steps">
        <li>Mettre l'eau ({water}g).</li>
        <li>Mettre le sel ({salt}g).</li>
        <li>Mettre la farine ({weight}g).</li>
        <li>Mettre {ingredient} (ne jamais mettre au contact du sel).</li>
        <li>Mélanger.</li>
        <li>Mettre en boule et laisser reposer pendant 30/35 min (autolyse).</li>
        <li>Faire des rabats de l'extérieur vers l'intérieur et retourner en boule.</li>
        <li>Laisser reposer 3h (pointage).</li>
        <li>40 min avant la fin, faire chauffer le four avec la pierre à pizza si vous en avez une (ou 15 min pour une grille simple). Mettre le lèche-frite tout en bas du four. Préchauffer à 250°C.</li>
        <li>Peser la pâte et séparer si besoin de faire plusieurs pains.</li>
        <li>Faire des rabats et mettre en forme ronde ou en boule suivant le pain que l'on veut.</li>
        <li>Faire chauffer de l'eau dans une bouilloire.</li>
        <li>Si pierre à pizza, farinez-la un peu.</li>
        <li>Placer le pain mis en forme sur la pierre à pizza (ou la grille) et scarifier le dessus du pain (coups de lame). Fariner un peu le pain sur le dessus.</li>
        <li>Mettre l'eau chaude dans le lèche-frite pour créer de la vapeur et fermer vite le four pour garder la vapeur (coup de buée). Cuire pendant 25 min.</li>
        <li>À la fin, sortir le pain et le mettre sur une grille. Ne pas toucher le pain pendant 30/45 min, voire 1h, pour laisser l'eau s'évaporer (ressuage).</li>
      </ul>
      <div style={{ textAlign: 'center', marginTop: '2rem', fontStyle: 'italic', color: 'var(--accent-color)' }}>
        Bon appétit ! 🥖
      </div>
    </div>
  );
};

export default Recipe;
