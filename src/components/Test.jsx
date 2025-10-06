import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { inc } from '../features/counter/testNullSlice'; // ✅ import action

const Test = () => {
    const testVal = useSelector((state)=>state.test2.value)
    const dispatch=  useDispatch()
    return (
         <div>
            <button onClick={() => dispatch(inc())}>Increment Test</button>
            <h1>{testVal}</h1>
        </div>
    );
};

export default Test;