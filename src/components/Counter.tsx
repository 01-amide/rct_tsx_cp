import React, { Component } from "react";

// ✅ Step 1: Define props and state types
// This component doesn't accept any props, so we use {}.
// The state has one property: count (a number).
interface CounterState {
  count: number;
}

// ✅ Step 2: Extend React.Component with generic types
// React.Component<Props, State>
class Counter extends Component<{}, CounterState> {
  // ✅ Step 3: Initialize state with the correct type
  state: CounterState = {
    count: 0,
  };

  // ✅ Step 4: Type methods (arrow functions automatically bind `this`)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // ✅ Step 5: Render method stays the same
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// ✅ Step 6: Export the component
export default Counter;
