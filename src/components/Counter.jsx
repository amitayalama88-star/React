import React, {useState} from 'react'

function Counter() {
    let[count, setCount] = useState(0)
    // let[dec, setDec] = useState(100)
    let update = () => {
        setCount(count+1)
    }
    let decrement= ()=>{
        setCount(count-1)
    }
    let reset= ()=>{
        setCount(0)
    }
  return (
    <div>
        <h2>Count: {count}</h2>
        <button onClick={update}>Update</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset}>reset</button>

        
        <br></br>
        {/* <h2>Count: {dec}</h2>
        <button onClick={()=>setDec(dec-1)}>decrement</button> */}
      
    </div>
  )
}

export default Counter
