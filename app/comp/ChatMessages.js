import React from "react";
import ChatMessege from "./chatmessege";
  /*export function sendMessege() {
    console.log("it works")
  } 
    export  const chate = [
    {messege:"hello chate boot", sender:"user"},
    {messege:"hello! how can i help you?", sender:"robot"},
    {messege:"can you get me todays date?", sender:"user"},
    {messege:"today is september 24", sender:"robot"}
  ] */
  function ChatMesseges({messege}) {
    const chateMessegesREf = React.useRef(null);

    React.useEffect(() => {
    const containerofChateMessegesRef =  chateMessegesREf.current;
    if (containerofChateMessegesRef) {
      containerofChateMessegesRef.scrollTop = containerofChateMessegesRef.scrollHeight;
    }}, [messege]);
    return (
      <div ref={chateMessegesREf} className="chatMesseges">
        {messege.map((item , index) => (
          <ChatMessege key={index} messege={item.messege} sender={item.sender}/>
        ))}
      </div>
    );
  }
  export default ChatMesseges;