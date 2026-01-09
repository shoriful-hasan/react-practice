import React, { useState } from 'react';

const Counter = () => {


    const [count,setcount] = useState(0);


const handleAdd = ()=>{
    const newcount = count + 1 ;
    setcount(newcount)
}
const handlered = ()=>{
    const newcount = count - 1 ;
    setcount(newcount)
}



    return (
        <div>
            <h2>count : {count}</h2>
            <button onClick={handleAdd}>Click counter</button>
            <button onClick={handlered}>Reduce</button>
        </div>
    );
};

export default Counter;