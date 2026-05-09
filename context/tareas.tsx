'use client'
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task } from '../modelos/tarea';

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);
export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(), // Genera un ID único basado en el tiempo
      title,
      status: 'Pendiente'
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const deleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter(t => t.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks debe ser utilizado dentro de un TaskProvider');
  }
  
  return context;
};