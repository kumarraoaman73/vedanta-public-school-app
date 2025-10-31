import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function Splash(){
  const nav = useNavigate()
  return (
    <div className="splash">
      <div style={{width:120,height:120,background:'white',borderRadius:16,display:'flex',alignItems:'center',justifyContent:'center',color:'#111',fontWeight:800}}>
        V
      </div>
      <h1>Vedanta Public School — with Aman</h1>
      <p className="slogan">Breaking Learning Barriers</p>
      <div style={{marginTop:20}}>
        <button className="button" onClick={()=>nav('/select-role')}>Enter App</button>
      </div>
    </div>
  )
}
