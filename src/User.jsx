import React, { useEffect, useState } from 'react';


const User = () => {

const [user,Setuser] = useState([])

useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(data=> Setuser(data))
},[])

console.log(user)

    return (
        <div>
           <h1>Totall User are {user.length}</h1> 
        </div>
    );
};

export default User;