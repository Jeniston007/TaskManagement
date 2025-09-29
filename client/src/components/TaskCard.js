import React from 'react';
import { Edit2, Trash2, Check, Calendar, User } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && !task.completed;

  return (
    <div className={`bg-white rounded-xl shadow-sm border-2 p-6 hover:shadow-lg transition-all duration-300 ${task.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggle(task._id, task.completed)}
            className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-500'
            }`}
          >
            {task.completed && <Check size={16} className="text-white" />}
          </button>
          <div className="flex-1">
            <h3 className={`text-lg font-semibold mb-2 ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
              {task.title}
            </h3>
            <p className="text-gray-600 text-sm mb-3">{task.description || 'No description'}</p>
            <div className="flex flex-wrap gap-3 text-sm">
              <div className="flex items-center gap-1 text-gray-500">
                <User size={14} />
                <span>{task.assignee || 'Unassigned'}</span>
              </div>
              <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 font-semibold' : 'text-gray-500'}`}>
                <Calendar size={14} />
                <span>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
        </div>
      </div>
      <div className="flex gap-2 pt-3 border-t">
        <button
          onClick={() => onEdit(task)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Edit2 size={14} />
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;