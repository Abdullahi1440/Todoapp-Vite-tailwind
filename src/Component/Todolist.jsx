import React from 'react'
import { FaCheck, FaEdit , FaTrash } from "react-icons/fa";
function Todolist({todo ,handledelete ,handlecomplete, handleupdate}) {

  return (
    
<>
<div    className='block flex-wrap text-wrap   flex-cols items-center  mx-auto   w-full  text-white mt-3 rounded-lg transition-all  duration-300 bg-gray-800 hover:bg-gray-600 '>
{todo.length >0 && todo.map((item )=>{
  return (
   
    
      <div key={item._id  }  className="  flex w-full justify-around p-5 ">
      
  <span className={`  text-white text-lg capitalize  tracking-wide   ${item.complete && "line-through "} } `}> {item.text} </span>
      
      
        <span className=" flex space-x-3 ">
          {!item.complete &&
          <>
          <FaCheck onClick={(e)=>handlecomplete(item)} className=" flex text-xl text-green-500" />
          <FaEdit onClick={()=>handleupdate(item)} className=" flex text-xl text-blue-500 " />
          </>
           }
          
          <FaTrash onClick={(e)=>handledelete(item._id)} className=" text-xl text-shadow-red-500" />
        </span>
    </div>

    
  );
})}

   
       
    </div>
    </>
 
)

}

export default Todolist