import React, { Component } from 'react';

// 1. Define the type for the state
interface CounterState {
  count: number; // The current count value
}

// 2. No props, so we use {} for the first type argument
class Counter extends Component<{}, CounterState> {
  // 3. Initialize state with type annotation
  state: CounterState = {
    count: 0,
  };

  // 4. Increment method to update the count
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // 5. Render the counter UI
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
