import { useRef, useState } from 'react'
import { RiPlayListAddFill } from "react-icons/ri";

const AddTodo = ({addTodoHandler}) => {
    const [todoItem, setTodoItem] = useState('')
    const [date, setDate] = useState('')

    const todoRef = useRef(null)
    const dateRef = useRef(null)

    const todoChangeHandler = (e) => {
        setTodoItem(e.target.value)
    }

    const dateChangeHandler = (e) => {
        setDate(e.target.value)
    }

    return (
        <div className='mb-4 d-flex justify-content-between align-items-center'>
            <div className='mb-3'>
                <input ref={todoRef} onChange={todoChangeHandler} type="text" className='form-control' placeholder='Enter your todays plan' />
            </div>
            <div className='mb-3'>
                <input ref={dateRef} onChange={dateChangeHandler} type="date" className='form-control' />
            </div>
            <button onClick={() => addTodoHandler(todoItem, date)} className="btn btn-success">Add Todo <RiPlayListAddFill />
            </button>
        </div>
    )
}

export default AddTodo