import React from 'react'
import { IoTrashBin } from "react-icons/io5";


function TodoListComponent({ todoItems,setTodoItems }) {

function removeTodo(id){
  
  console.log(id);
  let removeTodo = todoItems.filter((todo) => todo.id !== id);
  setTodoItems(removeTodo);
}

  return (
    <div className='container mx-auto flex flex-col gap-[20px] items-center justify-center mt-[50px]'>
      {todoItems.length > 0 ?todoItems.map((elem) => {
        return (
          <div key={elem.id} className='bg-slate-300 w-[50%] p-[15px] rounded-lg flex justify-between items-center mt-[20px]'>
            <h2>{elem.title}</h2>
            
            <IoTrashBin size={32} onClick={() => removeTodo(elem.id)} />
          </div>
        )
      }) : <h2>Nema</h2>}
    </div>
  )
}

export default TodoListComponent