import React from 'react'

export default function Inputtask({text ,settext,handlesubmit}) {

  return (

     <div className='flex items-center mt-2 mb-2 w-full '>
      <form  id='form1' onSubmit={handlesubmit} className='w-full flex space-x-3'>
        <input name='text' value={text} onChange={e=>settext(e.target.value)} type="text"  placeholder='Enter your task here  '
         className='rounded-md  py-3 px-3  bg-white w-full border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 text-gray-700 ' />
        <button  className='text-lg  rounded-lg text-white bg-blue-400 py-3 px-3'>submit</button>
      </form>
    </div>
  ) 
}
