import React from 'react';
import './Friend.css'
const Friend = ({friend}) => {

const {id, name,username,address,phone} = friend

    return (
        <div className='box'>
            <p>Id :{id}</p>
            <p>Name :{name}</p>
            <p>UserName :{address.street}</p>
            <p>Phone :{phone}</p>
        </div>
    );
};

export default Friend;