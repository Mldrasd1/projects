'use client'
import Textbox from "./comp/text";
import React from "react";
import ChatMesseges from "./comp/ChatMessages";
import { Chatbot } from "./lib/chatbotR";

function Page() {
  const [messages, setMessages] = React.useState([ {messege:"hello chate boot", sender:"user"},
    {messege:"hello! how can i help you?", sender:"robot"},
    {messege:"can you get me todays date?", sender:"user"},
    {messege:"today is september 24", sender:"robot"}]);
    function addMessage(message) {  
      const NewMesseges = [...messages, {messege:message, sender:"user"}];
      setMessages(NewMesseges);
      const chatbotResponse = Chatbot.getResponse(message);
      setTimeout(() => {
        setMessages([...NewMesseges, {messege:chatbotResponse, sender:"robot"}]);
      
    },1000);}
  return (
    <div className="page">
     <ChatMesseges className="chateMesseges" messege={messages} />
     <Textbox onSend={addMessage} />
    </div>
  )
}
export default Page;