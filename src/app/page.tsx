'use client';

import { TaskProvider, useTasks } from '../../providers/tarea'; 
import { useState } from 'react';

export type TaskStatus = 'Pendiente' | 'En Proceso' | 'Completada';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}

function TodoApp() {
  const { tasks, addTask, deleteTask, updateTaskStatus } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    
    addTask(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto text-black">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-black">Mi Task Manager</h1>
      </header>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none text-black"
            placeholder="Título de la tarea"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none text-black"
            placeholder="Descripción breve"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button 
          type="submit" 
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Agregar Nueva Tarea
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 font-semibold text-black">Tarea</th>
                <th className="p-4 font-semibold text-black">Descripción</th>
                <th className="p-4 font-semibold text-black">Estado</th>
                <th className="p-4 font-semibold text-center text-black">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task: Task) => ( 
                <tr key={task.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-black">{task.title}</td>
                  <td className="p-4 text-slate-600 text-sm">{task.description}</td>
                  <td className="p-4">
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                      className={`text-xs font-bold p-2 rounded-full border-0 cursor-pointer outline-none ${
                        task.status === 'Completada' ? 'bg-green-100 text-green-700' : 
                        task.status === 'En Proceso' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En Proceso">En Proceso</option>
                      <option value="Completada">Completada</option>
                    </select>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-green-600 hover:text-green-800 font-medium text-sm transition-colors"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {tasks.length === 0 && (
          <div className="p-10 text-center text-slate-400 italic">
            No hay tareas registradas
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <TaskProvider>
      <main className="min-h-screen bg-slate-50">
        <TodoApp />
      </main>
    </TaskProvider>
  );
}