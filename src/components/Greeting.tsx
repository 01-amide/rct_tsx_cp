// Import React (with TypeScript, this is the same as in JS)
import React from "react";

// ✅ Step 1: Define the type of props
// In TypeScript, we declare an interface (or type) to describe props.
interface GreetingProps {
  name: string; // name must be a string
}

// ✅ Step 2: Type the functional component
// We explicitly say Greeting is a React.FC (Function Component) with props of type GreetingProps.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // ✅ Step 3: TypeScript now knows 'name' is always a string
    return <div>Hello, {name}!</div>;
};

// ✅ Step 4: Export stays the same
export default Greeting;
