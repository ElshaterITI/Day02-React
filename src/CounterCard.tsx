import { useEffect, useState } from "react"

export default function CounterCard(){
    const [count, setCount] = useState(0)
    return(
        <>
        <div className="counter-card-container card">
            <p className="my-count">{count}</p>
            <button onClick={()=> {setCount(count + 1)}}>CLICK ME</button>
        </div>
        </>
    )
}