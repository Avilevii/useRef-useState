import React from "react";
import TextBox from "./comps/TextBox";
import { useRef } from "react";
import Counter from "./comps/Counter"
import SetInterval from "./comps/SetInterval";

export default function App() {
  
  const inputRef = useRef<HTMLInputElement>(null);
  const showInput = () => {
    if (inputRef.current) {
      console.log(inputRef.current.value);
    }
  };
  return (
    <div>
      <TextBox inputRef={inputRef} />
      <button onClick={showInput}>showInput</button>
      <Counter />
      <SetInterval/>
    </div>
  );
}
