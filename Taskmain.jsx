import { useState } from "react";
import Task from "./Task";

function Taskmain()
{
    let [task,settask]=useState([]);

    let tasklist=task.map((t)=><Task delete1={delete1} complete1={complete1} name={t.name} id={t.id}></Task>);
   
   function createtask(name)
   {

    let newtask={
        name:name,
        id:Date.now()
    };

    settask([...task,newtask]);

    document.getElementById("input").value="";

   }

   function complete1(id)
   {
    document.getElementById(id).style.textDecoration="line-through";
   }

   function delete1(id)
   {

    let newlist=task.filter((t)=>t.id != id);

    settask(newlist);

   }
   
    return(

        <>
        <div>
            <input type="text" id="input" />
            <button onClick={()=>createtask(document.getElementById("input").value)}>Create</button>
        </div>
        {tasklist}
        </>
    );
}

export default Taskmain