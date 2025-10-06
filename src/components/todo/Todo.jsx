import React from "react";
import { useSelector } from "react-redux";

const Todo = () => {


    const todos = useSelector(state => state.todo);

    console.log(todos);
    


  return (
    <div className="h-screen items-center  flex">
      <div className="card w-[500px] mx-auto p-5 font-bold text-2xl bg-white shadow-xl">
        <div className="card-header shadow p-5 ">
          <h4>Todo App</h4>
          <div className="flex justify-between mt-3">
            <input
              className="w-[75%] font-semibold text-light text-lg  border-b-1 p-2 focus:outline-none "
              type="text"
              placeholder="add new"
            />
            <button className="w-[25%] font-semibold text-light text-lg text-white bg-blue-500 p-2 ">
              add new +
            </button>
          </div>
        </div>

        <div className="card-body">
          <div className="text-sm items-center  flex justify-between mt-5 border-b-2 pb-3 border-[rgba(119,119,119,0.19)] font-semibold">
            <div>#</div>
            <div>context</div>
            <div>action</div>
          </div>
          <div className="text-sm items-center flex justify-between mt-5 border-b-2 pb-3 border-[rgba(119,119,119,0.19)] font-semibold">
            <div>01</div>
            <div>context 01</div>
            <div className="bg-amber-500 p-2 rounded text-white"> Delete </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
