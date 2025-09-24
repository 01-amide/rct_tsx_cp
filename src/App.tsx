// ✅ Import your components

import Counter from "./components/Counter";
import Greeting from "./components/Greeting";


// ✅ Define the App component
function App() {
  return (
    <div style={{ padding: "20px" }}>
      {/* Render Greeting component with a name prop */}
      <Greeting name="Eliezer" />

      {/* Render Counter component */}
      <Counter />
    </div>
  );
}

export default App;
