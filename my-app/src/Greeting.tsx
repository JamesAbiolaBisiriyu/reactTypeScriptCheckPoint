// import React from 'react'; 
// const Greeting = ({ name }) => { 
// return <div>Hello, {name}!</div>;
//  };
//  export default Greeting;

import React from 'react';

// 1. Define the type for the props the component expects
interface GreetingProps {
  name: string; // 'name' must be a string
}

// 2. Use the defined type in the component
const Greeting = ({ name }: GreetingProps) => {
  // 3. Return the JSX with the typed prop
  return <div>Hello, {name}!</div>;
};

export default Greeting;