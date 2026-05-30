import { Card } from "./Card";
import { useState } from "react";
import { Input } from "./Input";
import axios from "axios";
import { useEffect } from "react";


export const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const addTaskHandler = async (newTask) => {
        try{
            const body = {
                activity_id: Math.random(),
                todo_description: newTask
            }
            await axios.post("http://localhost:8080/create", body);
            await fetchAllTasks();
        }
        catch(error){
            console.log(error);
        }
    
    }
    const fetchAllTasks = async () => {
      try{
        const response = await axios.get("http://localhost:8080/");
        console.log(response);
        setTasks(response.data);
      }  
      catch(error){
        console.log(error);
      }
    };
    useEffect(()=>{
        fetchAllTasks();
    }, []);


    const deleteTaskHandler = (completedId) => {
        setTasks((prev)=>{
            return prev.filter((task) => task.id !== completedId);
        })
    };
    return(
        <div className="tasks">   
        <h1>Tasks</h1>
        <Input onAddTask={addTaskHandler} />
        {tasks.map((task)=>{
                return <Card key={task.activity_id} text={task.todo_description} id={task.activity_id} onTaskComplete={deleteTaskHandler} />
            })}
        </div>
    );
}   