import { FormEvent, useContext, useState } from "react";
import styles from "./styles.module.scss";
import { TasksContext } from "../../context/TasksContext";

export const Tasks: React.FC = () => {
    const [taskTitle, setTaskTitle] = useState("");
    const { tasks, setTasks,handleToggleTaskStatus } = useContext(TasksContext);

    function handleSubmitAddTask(event: FormEvent) {
        event.preventDefault();

        if (taskTitle.length < 3) {
            alert("Não é possível adicionar uma tarefa com menos de 3 caracteres")
            return;
        }

        const newTasks = [
            ...tasks, { id: new Date().getTime(), title: taskTitle, done: false },
        ];

        setTasks(newTasks);

        localStorage.setItem('tasks', JSON.stringify(newTasks));

        setTaskTitle("");
    }

    function handleRemoveTask(taskId: number) {
        const newTasks = tasks.filter(task => task.id !== taskId);
        setTasks(newTasks);
        localStorage.setItem('tasks', JSON.stringify(newTasks));
    }

    return (
        <section className={styles.container}>
            <form onSubmit={handleSubmitAddTask}>
                <div>
                    <label htmlFor="task-title">Adicionar Tarefa</label>
                    <input value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} type="text" id="task-title" placeholder="Titulo da Tarefa" />
                    <button>Adicionar Tarefa</button>
                </div>
            </form>

            <ul>
                {tasks.map(task => {
                    return (
                        <li key={task.id}>
                            <input type="checkbox" id={`task-${task.id}`} onChange={() => handleToggleTaskStatus(task.id)} />
                            <label className={task.done ? styles.done : ""} htmlFor={`task-${task.id}`}>{task.title}</label>

                            <button onClick={()=>handleRemoveTask(task.id)}>Remove</button>
                        </li>
                    );
                })}
            </ul>
        </section >
    );
};