import {useState} from "react"
export  default function Counter(){
//state variable
const [count, setCount]=useState(7);
return (
    <>
    {/* React fragment*/}
    <div>Count :{count}</div>
    <button onClick ={()=> setCount(count +1)}>+</button>
    <button>-</button>
    </>
)
}