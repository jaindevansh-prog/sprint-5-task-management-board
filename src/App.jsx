import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";

function App() {

const [task,setTask]=useState("");
const [priority,setPriority]=useState("Medium");
const [search,setSearch]=useState("");

const [todo,setTodo]=useState([]);
const [progress,setProgress]=useState([]);
const [done,setDone]=useState([]);

useEffect(()=>{

const saved=localStorage.getItem("taskBoard");

if(saved){

const data=JSON.parse(saved);

setTodo(data.todo);
setProgress(data.progress);
setDone(data.done);

}

},[]);

useEffect(()=>{

localStorage.setItem("taskBoard",

JSON.stringify({

todo,
progress,
done

})

);

},[todo,progress,done]);

const addTask=()=>{

if(task.trim()===""){

alert("Enter Task");

return;

}

const newTask={

text:task,

priority

};

setTodo([...todo,newTask]);

setTask("");

setPriority("Medium");

};

const deleteTodo=(index)=>{

setTodo(todo.filter((_,i)=>i!==index));

};

const deleteProgress=(index)=>{

setProgress(progress.filter((_,i)=>i!==index));

};

const deleteDone=(index)=>{

setDone(done.filter((_,i)=>i!==index));

};

const moveToProgress=(index)=>{

const item=todo[index];

setProgress([...progress,item]);

deleteTodo(index);

};

const moveToDone=(index)=>{

const item=progress[index];

setDone([...done,item]);

deleteProgress(index);

};

const backToTodo=(index)=>{

const item=progress[index];

setTodo([...todo,item]);

deleteProgress(index);

};

const backToProgress=(index)=>{

const item=done[index];

setProgress([...progress,item]);

deleteDone(index);

};

const filterTasks=(tasks)=>{

return tasks.filter(task=>

task.text.toLowerCase().includes(search.toLowerCase())

);

};

return(

<div className="app">

<Header/>
<div className="stats">

  <div className="stat-card">
    <h3>{todo.length + progress.length + done.length}</h3>
    <p>Total</p>
  </div>

  <div className="stat-card">
    <h3>{todo.length}</h3>
    <p>To Do</p>
  </div>

  <div className="stat-card">
    <h3>{progress.length}</h3>
    <p>Progress</p>
  </div>

  <div className="stat-card">
    <h3>{done.length}</h3>
    <p>Done</p>
  </div>

</div>

<TaskForm

task={task}

setTask={setTask}

priority={priority}

setPriority={setPriority}

addTask={addTask}

search={search}

setSearch={setSearch}

/>

<div className="board">

<Column

title="To Do"

tasks={filterTasks(todo)}

moveTask={moveToProgress}

deleteTask={deleteTodo}

backTask={()=>{}}

showMove={true}

showBack={false}

/>

<Column

title="In Progress"

tasks={filterTasks(progress)}

moveTask={moveToDone}

deleteTask={deleteProgress}

backTask={backToTodo}

showMove={true}

showBack={true}

/>

<Column

title="Done"

tasks={filterTasks(done)}

moveTask={()=>{}}

deleteTask={deleteDone}

backTask={backToProgress}

showMove={false}

showBack={true}

/>

</div>

</div>

);

}

export default App;