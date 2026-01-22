import { useState } from 'react'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'

const App = () => {
  const [todos, setTodos] = useState([
    {id: 1, todoItem: 'Learn React', date:'2023-10-01', completed: false},
    {id: 2, todoItem: 'Buid a Todo App', date:'2023-10-02', completed: false},
    {id: 3, todoItem: 'Delay the App', date:'2023-10-03', completed: false},
    {id: 4, todoItem: 'Refractor Code', date:'2023-10-04', completed: false},
  ])

  const addTodoHandler = (todoItem, date) => {
    setTodos([
      {
        id: todoItem.length + 1,
        todoItem,
        date,
        completed: false
      },
      ...todos,
    ])
  }

  const markAsCompleted = (id) =>{
    setTodos(todos.map(todo => todo.id == id ? {id: todo.id, todoItem: todo.todoItem, date:todo.date, completed:true} : todo))
  }

  return (
    <div className='app my-5 container mx-auto p-4 bg-dark rounded-4 shadow-md text-white'>
      <h1 className='mb-4 text-center'>TodoList</h1> 
      <AddTodo addTodoHandler={addTodoHandler}/>
      <TodoList markAsCompleted={markAsCompleted}  todos={todos}/> 
    </div>
  )
}

export default App
