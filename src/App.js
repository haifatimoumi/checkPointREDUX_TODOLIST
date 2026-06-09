import React, { useState } from "react";


/*
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    setTasks([...tasks, task]);
    setTask("")
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> ToDo List</h1>

      <input
        type="text"
        placeholder="Add a new task."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ margin: "10px" }}>
            {t}
            <button
              onClick={() => deleteTask(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;*/

import { DELETE_TASK, ADD_TASK } from "./js/constants/action-types";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const tasks=useSelector(state=>state);
  const dispatch=useDispatch();
  const [Task, setTask]=useState("");

  const addTask=()=>{
    dispatch({
      type: ADD_TASK,
      payload: Task
    });
    setTask("");
  };
  const deleteTask=(index)=>{
 dispatch({ type: DELETE_TASK, payload: index });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>ToDo List</h1>

      <input
        type="text"
        placeholder="Add a new task."
        value={Task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ margin: "10px" }}>
            {t}
            <button
              onClick={()=>deleteTask(index)
              }
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
