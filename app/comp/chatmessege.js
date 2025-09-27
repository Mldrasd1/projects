import React from 'react'
import Image from 'next/image'
;


function ChatMessege({messege, sender}) {
   /* if (sender==='robot'){
      return (   <div>
         <Image   width={50}
             height={40}
             src="/robot.webp" 
             alt='Gogo'
 />
       {messege}
       </div>
    ) }
       the same as 
        {sender==="robot" &&  <Image   width={50}height={40}src="/robot.webp"  alt='Gogo' /> }
       
       */
  return (
       <div className={sender==='user' ? 'userChateMessage' : 'robotChateMessage'} >
        {sender==="robot" &&  <img   className='chateMessageProfile'  src="/robot.webp"  alt='robot' /> }
          <p className='theMessageText'>{messege}</p>
         {sender==="user" &&  <img  className='chateMessageProfile' src="/gogo.jpeg"  alt='Gogo' /> }
       </div>
  )
}
  export default ChatMessege;
