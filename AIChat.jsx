import React, {useState, useEffect, useRef} from 'react'

export default function AIChat({onClose,user}){
  const [messages,setMessages] = useState([{from:'bot',text:'Hi! I\'m AmanBot — your AI Mentor. How can I help today?'}])
  const [value,setValue] = useState('')
  const bodyRef = useRef()
  useEffect(()=>{ if(bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight },[messages])
  const send = ()=>{
    if(!value) return
    const text = value
    setMessages(m=>[...m,{from:'user',text},{from:'bot',text:'(AmanBot) — This is a demo reply. In production the AI responds here.'}])
    setValue('')
  }
  return (
    <div className="chat-window" role="dialog" aria-label="AmanBot chat">
      <div className="chat-header">
        <div style={{fontWeight:800}}>AmanBot</div>
        <div className="small" style={{marginLeft:8}}>AI Mentor</div>
        <div style={{flex:1}}></div>
        <button onClick={onClose} className="button">X</button>
      </div>
      <div className="chat-body" ref={bodyRef}>
        {messages.map((m,i)=>(
          <div key={i} style={{marginBottom:8, textAlign: m.from==='bot'?'left':'right'}}>
            <div style={{display:'inline-block',padding:8,borderRadius:8,background:m.from==='bot'?'#eef2ff':'#e6ffe9'}}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input className="input" value={value} onChange={e=>setValue(e.target.value)} placeholder="Ask AmanBot..." />
        <button className="button" onClick={send}>Send</button>
      </div>
    </div>
  )
}
