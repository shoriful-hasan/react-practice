import React, { useEffect, useState } from 'react';

import './Friend.css'
import Friend from './Friend';

const Friends = () => {

const [friends,setfriends]  = useState([])

useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setfriends(data))
},[])


    return (
        <div className='box'>
            <h1>There have two friends</h1>
            {
                friends.map((friend)=><Friend key={friend.id} friend={friend}></Friend>)
            }
        </div>
    );
};

export default Friends;