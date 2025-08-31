import React from 'react'


export default function TextBox(props) {
  return (
    <div>
        <input type="text" 
        ref= {props.inputRef} />
    </div>
  )
}
