import { useEffect, useState } from "react";

function MyComponent(){
    const [count,setCount]=useState(0);
    useEffect(()=>{
        
            document.title=`${count}`;
    
    })
    return(
        <div>
            <h2>{count}</h2>
            <button onClick={()=>setCount(count+1)}>Add</button>
        </div>
    )

}
export default MyComponent;
