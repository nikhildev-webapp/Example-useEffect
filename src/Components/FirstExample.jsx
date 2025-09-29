import { useState, useEffect } from "react";
import React from 'react'

const FirstExample = () => {
    const [count, setCount] = useState(0);

    // *This effect runs after every render.
    useEffect(() => {
        alert('Component rendered or updated!');
    });
    
    // *This effect runs only when 'count' changes.
    useEffect(() => {
        console.log(`Count is updated to ${count}`);
      }, [count]);
    

  return (
    <div>
    <p>You clicked {count} times</p>
    <button onClick={() => setCount(count + 1)}>Click me</button>
  </div>
  )
}

export default FirstExample
