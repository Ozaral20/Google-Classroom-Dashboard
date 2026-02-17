import { useState } from "react";

function Counter(){
    
    const [count, setCount] = useState(0)
    function toggleLimit(action:string):boolean{
        if(action === 'increment' && count >= 11){
            return false
        }else if(action === 'decrement' && count <=0){
            return false
        }
        return true
    }
    if(count >=11){
        setCount(0)
    }
    return(
        <div>
            <h2>Counter Component</h2>
            <p>Count: {count}</p>
            <button className="btn btn-secondary" onClick={() => { toggleLimit("increment") && setCount(count + 1); }}
                disabled={count>=11}>Increment</button>
            <button className="btn btn-secondary" onClick={() => { toggleLimit("decrement") && setCount(count - 1); }} disabled={count<=0}>Decrement</button>
        </div>
    )
}
export default Counter;