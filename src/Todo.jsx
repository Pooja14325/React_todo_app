import React from 'react'
import { FaCheck } from "react-icons/fa6";


const Todo = ({id, todoItem, date, completed, markAsCompleted}) => {
  return (
    <>
     <h4 className='w-50'>{todoItem}</h4>
     <p className='w-25'>{date}</p>
     <p className='w-25'>{completed ? 'Completed' : 'Not Completed'}</p>

     <hr/>
     <button onClick={() => markAsCompleted(id)} className="btn-dark btn"><FaCheck />
</button>
    </>
  )
}

export default Todo