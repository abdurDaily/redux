import { configureStore } from '@reduxjs/toolkit'
import  counterSlice  from '../features/counter/counterSlice'
import  testNullSlice  from '../features/counter/testNullSlice'
import  likeSlice  from '../features/like/likeSlice'
import todoSlice  from '../features/todo/todoSlice'




export default configureStore({
  reducer: {
    test: counterSlice,
    test2: testNullSlice,
    like: likeSlice,
    todo: todoSlice
  }
})