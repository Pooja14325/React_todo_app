import React from 'react'
import Todo from '../Todo'

const TodoList = ({todos, markAsCompleted}) => {
  return (
    <div>
        {todos.map(todo => (
            <div className='d-flex justify-content-between align-items-center bg-info text-dark fw-bold p-3 mb-2 rounded' key={todo.id} >
            <Todo  markAsCompleted={markAsCompleted} todoItem={todo.todoItem} id={todo.id} date={todo.date} completed={todo.completed}/>
            </div>
        ))}
    </div>
  )
}

export default TodoList