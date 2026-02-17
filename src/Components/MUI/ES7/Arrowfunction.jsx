import { Button } from '@mui/material'
import React from 'react'

export default function Arrowfunction() {
    function Myfunction(){
        return(
            <h3>normal function</h3>
        )
    }

    //arrow function
    const Arrow = ()=>{
        return(
            <h3> arrow function using multiple statement</h3>
        )
    }

    const Singlearrow = ()=> <h3> arrow function using single statement</h3>
    const Handleclick=()=> alert('button clicked')
    const Handlegreet = (name)=>{
        return(
            alert("Hello" +name)
        )
    }
  return (
    <div>
      <Myfunction/>
      <Arrow/>
      <Singlearrow/>
      <Button variant="contained" onClick={Handleclick}>Click me</Button>
      <Button variant="contained" onClick={()=>console.log("Hello")}> GREET</Button>
      <Button onClick={()=> Handlegreet=("user")}>Passing Arguement</Button>
      
    </div>
  )
}
