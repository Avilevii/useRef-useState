import React, { useRef, useState } from 'react'

export default function Counter() {
    const [count, setCount] = useState(0);
    const countRef = useRef(0);
  return (
    <div>
        <h2>Current:{count}, previous:{countRef.current}</h2>
        <button onClick={() => {countRef.current = count;setCount(count + 1)}}>+ 1</button>
        <button onClick={()=> {countRef.current = count; setCount(count - 1)}}>- 1</button>
    </div>
  )
}
