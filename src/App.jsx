import { useEffect, useState } from "react"
import { GiH2O } from "react-icons/gi";
import { ToastContainer, toast } from 'react-toastify';
import TodoInmputComponenet from "./components/TodoInmputComponenet";
import TodoListComponent from "./components/TodoListComponent";


function App() {
//smjesti sve todos
const [todoItems, setTodoItems] = useState([]);
useEffect(()=>{
  console.log(todoItems);
},[todoItems])
 
  return (
    <div className="container mx-auto flex flex-col items-center justify-center">
      <h1 className="text-[60px] text-green-600 font-extrabold my-[30px]">todo app</h1>
      <TodoInmputComponenet todoItems={todoItems} setTodoItems={setTodoItems} />
      <TodoListComponent todoItems ={todoItems} setTodoItems={setTodoItems} />
      <ToastContainer todoItems ={todoItems}/>
    </div>
  )
}

export default App
