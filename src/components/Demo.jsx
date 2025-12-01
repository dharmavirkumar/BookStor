import { useRef } from "react";
import { useState } from "react"

export default function Demo(){
    const [y,sety]=useState(0);
    const z=useRef(0);
    let x=0;
    return(
        <>
        <button onClick={()=>{x=x+1;}}>+x</button>
        <p>{x}</p>
        <button onClick={()=>{sety(y+1);}}>+y</button>
        <p>{y}</p>
        <button onClick={()=>{z.current=z.current+1;}}>+z</button>
        <p>{z.current}</p>
        </>
    )
}