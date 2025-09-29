import React, { useState, useEffect } from 'react';
import TaskDashboard from './components/TaskDashboard';
import TaskForm from './components/TaskForm';
import { taskApi } from './api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await taskApi.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks. Please check if the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskApi.updateTask(editingTask._id, taskData);
        setEditingTask(null);
      } else {
        await taskApi.createTask(taskData);
      }
      await loadTasks();
      setCurrentPage('dashboard');
    } catch (err) {
      alert('Failed to save task. Please try again.');
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskApi.deleteTask(id);
        await loadTasks();
      } catch (err) {
        alert('Failed to delete task. Please try again.');
        console.error(err);
      }
    }
  };

  const handleToggleTask = async (id, currentStatus) => {
    try {
      await taskApi.updateTask(id, { completed: !currentStatus });
      await loadTasks();
    } catch (err) {
      alert('Failed to update task. Please try again.');
      console.error(err);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setCurrentPage('form');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="bg-white rounded-xl p-8 shadow-lg max-w-md">
          <div className="text-red-500 text-center mb-4">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">Connection Error</h3>
          <p className="text-gray-600 text-center mb-6">{error}</p>
          <button
            onClick={loadTasks}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {currentPage === 'dashboard' ? (
        <TaskDashboard
          tasks={tasks}
          onAddClick={() => {
            setEditingTask(null);
            setCurrentPage('form');
          }}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
        />
      ) : (
        <TaskForm
          onBack={() => {
            setEditingTask(null);
            setCurrentPage('dashboard');
          }}
          onSubmit={handleAddTask}
          editTask={editingTask}
        />
      )}
    </>
  );
}

export default App;