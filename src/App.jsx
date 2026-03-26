import React, { useState } from 'react'
import "bootstrap/dist/css/bootstrap.css"
const App = () => {
    const [name,setName]= useState('')
    const [email,setEmail]= useState('')
    const [mobile,setMobile]= useState('')
    const [newpaswd,setNewpaswd]= useState('')
    const [cnfmpswd,setCnfmpswd]= useState('')
    
    
    const SubmitEvent=()=>{
    const payload={name,email,mobile,newpaswd,cnfmpswd}
    console.log(payload);
    }
  return (
    <>
   <div className="container-fluid">
    <div className='row'>
      <div className="col-sm-4"></div>
      <div className="col-sm-4">
        <h1 className='text-center'> <span className='text-danger'>Registration</span>#<span className='text-danger'>Form</span></h1>
        
        <input onChange={(e)=>setName(e.target.value)} type="text" className='form-control mb-3' placeholder='Enter Your Name' />
        <input onChange={(e)=>setEmail(e.target.value)} type="email" className='form-control mb-3' placeholder='Enter Your Email' />
        <input onChange={(e)=>setMobile(e.target.value)} type="string" className='form-control mb-3' placeholder='Enter Your Mobile Number' />
        <input onChange={(e)=>setNewpaswd(e.target.value)} type="password" className='form-control mb-3' placeholder='New Password' />
        <input onChange={(e)=>setCnfmpswd(e.target.value)} type="password" className='form-control mb-3' placeholder='Confirm Password' />
        <input  onClick={SubmitEvent}  type="Submit" className='form-control btn btn-primary ' />
       
      </div>
      <div className="col-sm-4"></div>
    </div>
   </div>
      
    </>
  )
}

export default App
