
## 1. What is JSX, and why is it used?
**JSX (JavaScript XML)** is a special syntax used in React that looks like HTML but actually compiles down to JavaScript.  
It allows us to **write UI in a way that feels like HTML**, but with the full power of JavaScript.

✅ Example:
```jsx
const element = <h1>Hello, World!</h1>;
```
JSX is used because:

* It makes the code easier to read and write.

* We can mix HTML-like structure with JavaScript logic.

* It helps React show what the UI should look like.

## 2. What is the difference between State and Props?

* State
  * Managed inside a component.
  * Can change (mutable).
  * Used for data that changes over time (like form inputs, counters).

* Props
  * Passed from a parent component to a child.
  * Read-only (immutable).
  *Used to pass data or functions into components.

📌 Think of props like arguments to a function, and state like local variables inside a function.

## 3. What is the useState hook, and how does it work?

useState is a React hook that lets you add state to a functional component.

✅ Example:
```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```
How it works:

* useState(initialValue) returns an array with two items:

1. The current value of the state.

2. A function to update that state.

* When you call the setter function (e.g., setCount), React re-renders the component with the new state.

## 4. How can you share state between components in React?

There are several ways:

1. Lift state up

* Move the state to the closest common parent and pass it down via props.

2. Context API

* For deeply nested components, use React’s Context to avoid prop drilling.

3. State management libraries

* For large apps, use tools like Redux, Zustand, or Recoil.

📌 Rule of thumb:

* Use lifting state up for small apps.

* Use Context/Redux for bigger apps with many components needing the same state.

## 5. How is event handling done in React?

Event handling in React is very similar to handling events in plain JavaScript, but with some differences:

* Events are named in camelCase (e.g., onClick not onclick).

* You pass a function as the event handler, not a string.

✅ Example:
```jsx
function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
}
```
React wraps events in a SyntheticEvent system, which makes them work consistently across all browsers.
