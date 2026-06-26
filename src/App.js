import React, { useState, useEffect } from 'react';
import './App.css';
 function App() {
  // نجيبوا البيانات من localStorage إذا كانت موجودة، وإلا نخلوها قائمة فارغة
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
const [input,setInput] = useState("");
  // هاد الـ useEffect تحفظ المهام كلما تغيرت قائمة tasks
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);
  const addTask = () => {
    if (input.trim() !==""){
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  const deleteTask = (indexToDelete) => {
  setTasks(tasks.filter((_, index) => index !== indexToDelete));
};
  return(
    <div className="todo-app">
      <div className="task-card"></div>
<h1>to-do list</h1>
<div className="input-container"></div>
<input
className="task-input"
value={input}
onChange={(e) => setInput(e.target.value)}
placeholder="enter the text ..."
/>
<button className="add-button" onClick={addTask}>Add</button>
<ul>
  {tasks.map((task,index) =>(
    <li key={index}>{task}
    <button className="delete-btn" onClick={() => deleteTask(index)}>
    delete
      </button></li>
  ))}
</ul>

    </div>
  );
}
export default App;
