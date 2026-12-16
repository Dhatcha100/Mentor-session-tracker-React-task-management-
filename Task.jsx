function Task(props)
{
    return(
        <>
        <h2 id={props.id}>{props.name}</h2>
        <button onClick={()=>props.complete1(props.id)}>Complete</button>
        <button onClick={()=>props.delete1(props.id)}>Delete</button>
        </>
    );
}

export default Task;