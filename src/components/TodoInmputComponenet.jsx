import React, { useState } from 'react'
import { toast } from 'react-toastify';

function TodoInmputComponenet({todoItems, setTodoItems}) {

const [currentTodo, setCurrentTodo] = useState('');

function handleTodoInput(event){
    setCurrentTodo(event.target.value);
}

function handleTodo(){
  if(currentTodo){
    console.log(currentTodo);
    setTodoItems([...todoItems, {title: currentTodo, id: new Date().getTime()}]);
    setCurrentTodo('');
  }
  else{
    toast.warn('unesi neki string ');
  }
   
}

  return (
    <div>
        <input
          type="text"
          placeholder="input your task"
          className='border rounded-lg px-[20px] py-[10px] outline-none mx-auto'
          onChange={handleTodoInput}
          value={currentTodo}
        />

        <button onClick={handleTodo} className='px-[20px] py-[10px] bg-green-600 mx-[20px] rounded-lg text-white'>
            Add Task
        </button>
    </div>
  )
}

export default TodoInmputComponenet