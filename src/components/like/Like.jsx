import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increaseLike } from '../../features/like/likeSlice';

const Like = () => {
    const like = useSelector(state => state.like.value)
    let dispatch = useDispatch();

    let onChangeHandler = () => {
        dispatch(increaseLike());
    }

    return (
        <div>
            <button onClick={onChangeHandler} >like</button>
            <p>{like}</p>
        </div>
    );
};

export default Like;