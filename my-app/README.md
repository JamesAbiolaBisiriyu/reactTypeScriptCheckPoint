# React TypeScript Checkpoint

## Project Overview

This project demonstrates how to convert basic React components from JavaScript to TypeScript. The goal is to practice and showcase your ability to type both functional and class components, and to write well-commented, maintainable code.

---

## Instructions

You were given the following JavaScript code to convert:

### Code 01: Functional Component

```js
import React from "react";
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
export default Greeting;
```

### Code 02: Class Component

```js
import React, { Component } from "react";
class Counter extends Component {
  state = {
    count: 0,
  };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
export default Counter;
```

---

## Steps to Convert to TypeScript

1. **Rename files to `.tsx`** if not already done.
2. **Define types/interfaces** for component props and state.
3. **Annotate function and class components** with the correct types.
4. **Add comments** to explain each part of the code for clarity and maintainability.

---

## Example TypeScript Conversion

### Greeting.tsx

```tsx
import React from "react";

// Define the type for the props
type GreetingProps = {
  name: string; // The name to greet
};

// Functional component with typed props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
```

### Counter.tsx

```tsx
import React, { Component } from "react";

// Define the type for the state
interface CounterState {
  count: number; // The current count value
}

// No props, so we use {} for the first type argument
class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
```

---

## What You Demonstrate

- Understanding of TypeScript with React
- Proper use of interfaces/types for props and state
- Clean, well-commented code
- Ability to refactor and improve code maintainability

---

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```

---

## Author

Bisiriyu Abiola James
