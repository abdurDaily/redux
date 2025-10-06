import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment } from '../features/counter/counterSlice';

const Counter = () => {
    const count = useSelector((state) => state.test.value)
    const dispatch = useDispatch()
    return (
        <div>
            <button onClick={()=>dispatch(increment())}>increment</button>
            <h1> {count} </h1>
        </div>
    );
};

export default Counter;