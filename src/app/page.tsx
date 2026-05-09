'use client'
import { TaskProvider, useTasks } from '../../providers/tarea';
import { Task } from '../../modelos/tarea'; 
import { useState } from 'react';

function TodoApp() {
  const { tasks, addTask, deleteTask } = useTasks();
  const [text, setText] = useState('');

  return (
    <div className="p-8 max-w-2xl mx-auto text-black">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Lista de Tareas</h1>
      
      <div className="flex gap-2 mb-6">
        <input 
          className="border p-2 flex-1 rounded bg-white"
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Nueva tarea..."
        />
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          onClick={() => { 
            if(text.trim()) {
              addTask(text); 
              setText(''); 
            }
          }}
        >
          Agregar
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3 text-left">Descripción</th>
              <th className="p-3 text-center">Acción</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task: Task) => (
              <tr key={task.id} className="border-b last:border-none">
                <td className="p-3 text-gray-700">{task.title}</td>
                <td className="p-3 text-center">
                  <button 
                    onClick={() => deleteTask(task.id)} 
                    className="text-red-500 hover:text-red-700 font-medium"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan={2} className="p-4 text-center text-gray-400">
                  No hay tareas aún
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100">
        <TodoApp />
      </div>
    </TaskProvider>
  );
}