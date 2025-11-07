import React from 'react';

// 1. Définir un type pour les props du composant
interface GreetingProps {
  name: string;  // on précise que 'name' est une chaîne de caractères
}

// 2. Typage du composant fonctionnel avec React.FC (Function Component) et props typées
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // 3. Le reste du code reste similaire
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;