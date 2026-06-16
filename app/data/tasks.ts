import { Task } from "../types/task";

let tasks: Task[] = [];

export const getTasks = () => tasks;

export const addTask = (title: string) => {
  const newTask: Task = {
    id: Date.now().toString(),
    title,
    completed: false,
  };

  tasks.push(newTask);
  return newTask;
};

export const deleteTask = (id: string) => {
  tasks = tasks.filter((t) => t.id !== id);
};

export const toggleTask = (id: string) => {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
};