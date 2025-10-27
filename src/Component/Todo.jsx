import { use, useState } from 'react'

import Todolist from './Todolist'
import Inputtask from './Inputtask'
const Todo = () => {

const [text , settext]=useState("")
const [todo , setTodo]=useState([])
const [error ,setError]=useState('');
const [success ,setsuccess]=useState('')
const [todoupdate ,setTodopdate]=useState({});
const handledelete=(id)=>{
  const deleletetask=todo.filter((task)=>task._id !==id)
  setTodo(deleletetask);
  setsuccess("task successfully delele")
  setError("")
  settext('')
  setTimeout(() => {
    setsuccess("")
  }, 3000);

}
const handleupdate =(item)=>{
  settext(item.text)
setTodopdate(item)


}
const handlecomplete=(item)=>{
  const newtodo=todo.filter((t)=>t._id !==item._id)
  newtodo.push({_id:item._id , text:item.text , complete:'true'})
  setTodo(newtodo);
  setsuccess('completed successfully')
  setTimeout(() => {
    setsuccess('')
  }, 3000);

}

const handlesubmit=(e)=>{
  e.preventDefault();
if(text.trim()===''){
  setError("input text is required ") 
}
if(todoupdate && todoupdate._id){
const gettodofilteredold=todo.filter((old)=>old._id !== todoupdate._id)
//add todo getoldfilterold
gettodofilteredold.unshift({_id :todoupdate.id ,text ,complete:todoupdate.complete})
setTodo(gettodofilteredold)
settext('')
setsuccess('task succesfully  updated ')
setTimeout(() => {
  setsuccess('')
}, 3000);
}
else{
  todo.unshift({_id:Date.now() ,text:text ,complete:false})
  setTodo(todo);
  settext("")
  setError('')
  setsuccess('success fully added  your task')
setTimeout(() => {
  setsuccess()
}, 3000);
}

}
  return (
    <>
    <div className=" flex flex-col justify-center items-center mx-auto  mt-10 w-[80%] min-h-100vh py-10 px-10 bg-gray-700 shadow-lg ">
            <h1 className="text-center  items-center text-5xl text-white tracking-wide capitalize">Todo managent app </h1>
    <div className='flex items-center '>
      <span className='text-center text-xl font-light text-red-500 py-5 px-5  '>{error}</span>
      <span className='text-center text-xl font-light text-green-500 py-5 px-5  '>{success}</span>
    </div>
 <Inputtask text={text} settext={settext} handlesubmit={handlesubmit} />
 <Todolist todo={todo} setTodo={setTodo} handledelete={handledelete} handlecomplete={handlecomplete} handleupdate={handleupdate}/>  
  
    </div>

       </>
)
}

export default Todo