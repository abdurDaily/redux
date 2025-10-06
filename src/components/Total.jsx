import React from 'react';
import { useSelector } from 'react-redux';

const Total = () => {
    const counterVal = useSelector((state) => state.test.value);   // from counterSlice
    const testNullVal = useSelector((state) => state.test2.value); // from testNullSlice

    const total = counterVal + testNullVal;

    return (
        <div>
            <h2>Total: {total}</h2>
        </div>
    );
};

export default Total;
