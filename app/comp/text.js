'use client';
import React from 'react';
import { chate } from './ChatMessages';
function Textbox ({onSend}) {
    const [input, setInput] = React.useState('');
    function handleInputChange() {
      if (input.trim()==="") return;
      onSend(input);
      setInput('');
    }
    function savee(e) {
      setInput(e.target.value)
    }
    return  (
    <div className='textboc'>
        <input type="text" value={input}
         placeholder="Send a message to chatbot"
         onChange={savee}
         className='textinput'
         />
        <button className="sendbuttun"  onClick={handleInputChange} >Send</button>
    </div>
 )
}
export default Textbox;