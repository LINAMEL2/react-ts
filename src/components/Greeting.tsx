import React from "react";

// Interface des props
interface GreetingProps {
  name: string;
}

// Composant fonctionnel typé
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
