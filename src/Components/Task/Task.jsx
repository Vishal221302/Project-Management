import React, { useState } from 'react';
import {
  Plus,
  Filter,
  Search,
  User,
  Calendar,
  AlertCircle,
  MessageSquare,
  Paperclip,
  Clock,
  CheckCircle,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  List,
  Grid,
  ChevronDown,
  X,
  Tag,
  Users,
  ArrowUp,
  ArrowDown,
  Star,
  Bell,
  Share2,
  Archive,
  Download,
  Upload,
  Grid3x3,
  ListTodo
} from 'lucide-react';

// Kanban Board Component
const KanbanBoard = ({ tasks, onDragStart, onDragOver, onDrop, onTaskClick }) => {
  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-gray-100', textColor: 'text-gray-700' },
    { id: 'progress', title: 'In Progress', color: 'bg-orange-50', textColor: 'text-orange-700' },
    { id: 'review', title: 'Review', color: 'bg-blue-50', textColor: 'text-blue-700' },
    { id: 'completed', title: 'Completed', color: 'bg-green-50', textColor: 'text-green-700' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {columns.map((column) => (
        <div
          key={column.id}
          className={`${column.color} rounded-xl p-4`}
          onDragOver={(e) => onDragOver(e)}
          onDrop={(e) => onDrop(e, column.id)}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className={`font-bold ${column.textColor}`}>{column.title}</h3>
              <span className="bg-white px-2 py-1 rounded-full text-sm">
                {tasks.filter(t => t.status === column.id).length}
              </span>
            </div>
            <button className="p-2 hover:bg-white/50 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {tasks
              .filter(task => task.status === column.id)
              .map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => onDragStart(e, task.id)}
                  onClick={() => onTaskClick(task)}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {task.priority === 'high' && (
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      )}
                      <h4 className="font-semibold text-gray-700">{task.title}</h4>
                    </div>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <MoreVertical className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 rounded ${
                        task.priority === 'high' ? 'bg-red-100 text-red-700' :
                        task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {task.priority}
                      </span>
                      {task.dueToday && (
                        <span className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                          <Clock className="w-3 h-3" />
                          Today
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                      <span className="text-sm text-gray-600">{task.assignee}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500">
                      {task.comments > 0 && (
                        <div className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          <span className="text-xs">{task.comments}</span>
                        </div>
                      )}
                      {task.attachments > 0 && (
                        <div className="flex items-center gap-1">
                          <Paperclip className="w-3 h-3" />
                          <span className="text-xs">{task.attachments}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// List View Component
const ListView = ({ tasks, onTaskClick }) => {
  const [sortBy, setSortBy] = useState('dueDate');

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="font-semibold text-gray-700">Task</span>
                </div>
              </th>
              <th 
                className="py-4 px-6 text-left cursor-pointer"
                onClick={() => setSortBy('assignee')}
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Assignee</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              <th 
                className="py-4 px-6 text-left cursor-pointer"
                onClick={() => setSortBy('dueDate')}
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Due Date</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Priority</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Status</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr 
                key={task.id} 
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                onClick={() => onTaskClick(task)}
              >
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <div>
                      <div className="font-medium text-gray-700">{task.title}</div>
                      <div className="text-sm text-gray-500">{task.description}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <span className="text-gray-600">{task.assignee}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {task.dueDate}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    task.priority === 'high' ? 'bg-red-100 text-red-700' :
                    task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.priority}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    task.status === 'completed' ? 'bg-green-100 text-green-700' :
                    task.status === 'progress' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.status === 'todo' ? 'To Do' :
                     task.status === 'progress' ? 'In Progress' :
                     task.status === 'review' ? 'Review' : 'Completed'}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-4 h-4 text-gray-500" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Trash2 className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Task Details Drawer Component
const TaskDetailsDrawer = ({ task, isOpen, onClose, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdate(editedTask);
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50">
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="border-b border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-700">Task Details</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          {isEditing ? (
            <input
              type="text"
              value={editedTask?.title}
              onChange={(e) => setEditedTask({...editedTask, title: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-xl font-bold text-gray-700"
            />
          ) : (
            <h3 className="text-xl font-bold text-gray-700">{task.title}</h3>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-[calc(100vh-200px)]">
          <div className="space-y-6">
            {/* Status & Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                {isEditing ? (
                  <select
                    value={editedTask?.status}
                    onChange={(e) => setEditedTask({...editedTask, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="todo">To Do</option>
                    <option value="progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="completed">Completed</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    task.status === 'completed' ? 'bg-green-100 text-green-700' :
                    task.status === 'progress' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.status === 'todo' ? 'To Do' :
                     task.status === 'progress' ? 'In Progress' :
                     task.status === 'review' ? 'Review' : 'Completed'}
                  </span>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                {isEditing ? (
                  <select
                    value={editedTask?.priority}
                    onChange={(e) => setEditedTask({...editedTask, priority: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    task.priority === 'high' ? 'bg-red-100 text-red-700' :
                    task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.priority}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              {isEditing ? (
                <textarea
                  value={editedTask?.description}
                  onChange={(e) => setEditedTask({...editedTask, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg h-32 resize-none"
                />
              ) : (
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">{task.description}</p>
              )}
            </div>

            {/* Assignee & Due Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assignee</label>
                {isEditing ? (
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={editedTask?.assignee}
                      onChange={(e) => setEditedTask({...editedTask, assignee: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option>Sarah Johnson</option>
                      <option>Michael Chen</option>
                      <option>David Wilson</option>
                      <option>Emma Thompson</option>
                    </select>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <span className="text-gray-600">{task.assignee}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                {isEditing ? (
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={editedTask?.dueDate}
                      onChange={(e) => setEditedTask({...editedTask, dueDate: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {task.dueDate}
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              <div className="flex flex-wrap gap-2">
                {task.tags?.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
                {isEditing && (
                  <button className="flex items-center gap-1 px-3 py-1 border border-dashed border-gray-300 text-gray-500 rounded-full text-sm">
                    <Plus className="w-3 h-3" />
                    Add Tag
                  </button>
                )}
              </div>
            </div>

            {/* Attachments */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Attachments</label>
                <button className="text-sm text-orange-700 hover:text-orange-800">
                  <Upload className="w-4 h-4 inline mr-1" />
                  Upload
                </button>
              </div>
              <div className="space-y-2">
                {task.attachmentsList?.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Paperclip className="w-4 h-4 text-gray-500" />
                      <div>
                        <div className="text-sm text-gray-700">{file.name}</div>
                        <div className="text-xs text-gray-500">{file.size}</div>
                      </div>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
              <div className="space-y-4">
                {task.commentsList?.map((comment, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-700">{comment.user}</span>
                        <span className="text-xs text-gray-500">{comment.time}</span>
                      </div>
                      <p className="text-gray-600 mt-1">{comment.text}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <textarea
                      placeholder="Add a comment..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                      rows="2"
                    />
                    <button className="mt-2 px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800">
                      Post Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 p-6 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Share2 className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Archive className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
              {isEditing && (
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Task Form Component
const AddTaskForm = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignee: '',
    dueDate: '',
    priority: 'medium',
    tags: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      id: Date.now(),
      ...formData,
      status: 'todo',
      dueToday: formData.dueDate === new Date().toISOString().split('T')[0],
      comments: 0,
      attachments: 0,
      createdAt: new Date().toISOString()
    };
    onAdd(newTask);
    onClose();
    setFormData({
      title: '',
      description: '',
      assignee: '',
      dueDate: '',
      priority: 'medium',
      tags: []
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-700">Create New Task</h2>
              <button
                type="button"
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Task Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Enter task title"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
                rows="4"
                placeholder="Describe the task..."
              />
            </div>

            {/* Assignee & Due Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignee *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={formData.assignee}
                    onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  >
                    <option value="">Select assignee</option>
                    <option value="Sarah Johnson">Sarah Johnson</option>
                    <option value="Michael Chen">Michael Chen</option>
                    <option value="David Wilson">David Wilson</option>
                    <option value="Emma Thompson">Emma Thompson</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Priority & Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority *
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Add tags separated by commas"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ',') {
                        e.preventDefault();
                        const value = e.target.value.trim();
                        if (value && !formData.tags.includes(value)) {
                          setFormData({
                            ...formData,
                            tags: [...formData.tags, value]
                          });
                          e.target.value = '';
                        }
                      }
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          tags: formData.tags.filter((_, i) => i !== index)
                        })}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Options */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-medium text-gray-700 mb-4">Additional Options</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-600">Set as high priority</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-600">Send notifications to assignee</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-600">Add to project milestones</span>
                </label>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-6">
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Task
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main Tasks Page Component
const TasksPage = () => {
  const initialTasks = [
    {
      id: 1,
      title: 'Design Homepage Layout',
      description: 'Create wireframes and mockups for the homepage',
      assignee: 'Sarah Johnson',
      dueDate: '2024-11-15',
      status: 'progress',
      priority: 'high',
      tags: ['design', 'ui'],
      dueToday: false,
      comments: 3,
      attachments: 2,
      commentsList: [
        { user: 'Michael Chen', time: '2 hours ago', text: 'Can we add more white space?' },
        { user: 'Sarah Johnson', time: '1 hour ago', text: 'Updated with feedback' }
      ],
      attachmentsList: [
        { name: 'wireframe.pdf', size: '2.4 MB' },
        { name: 'design_specs.fig', size: '3.1 MB' }
      ]
    },
    {
      id: 2,
      title: 'Implement Payment Gateway',
      description: 'Integrate Stripe payment system with our platform',
      assignee: 'Michael Chen',
      dueDate: '2024-11-20',
      status: 'todo',
      priority: 'high',
      tags: ['backend', 'payment'],
      dueToday: false,
      comments: 1,
      attachments: 0
    },
    {
      id: 3,
      title: 'Mobile App UI Development',
      description: 'Develop iOS and Android app interfaces',
      assignee: 'Emma Thompson',
      dueDate: new Date().toISOString().split('T')[0],
      status: 'progress',
      priority: 'medium',
      tags: ['mobile', 'react-native'],
      dueToday: true,
      comments: 5,
      attachments: 3
    },
    {
      id: 4,
      title: 'API Documentation',
      description: 'Write comprehensive API documentation',
      assignee: 'David Wilson',
      dueDate: '2024-11-30',
      status: 'review',
      priority: 'low',
      tags: ['documentation', 'api'],
      dueToday: false,
      comments: 0,
      attachments: 1
    },
    {
      id: 5,
      title: 'Database Optimization',
      description: 'Optimize database queries and indexes',
      assignee: 'Michael Chen',
      dueDate: '2024-11-18',
      status: 'completed',
      priority: 'medium',
      tags: ['database', 'optimization'],
      dueToday: false,
      comments: 2,
      attachments: 0
    },
    {
      id: 6,
      title: 'User Testing Session',
      description: 'Conduct user testing for new features',
      assignee: 'Sarah Johnson',
      dueDate: new Date().toISOString().split('T')[0],
      status: 'todo',
      priority: 'high',
      tags: ['testing', 'user-research'],
      dueToday: true,
      comments: 0,
      attachments: 0
    }
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'
  const [filters, setFilters] = useState({
    highPriority: false,
    dueToday: false,
    assignedToMe: false,
    searchTerm: ''
  });
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskDrawer, setShowTaskDrawer] = useState(false);
  const [showAddTaskForm, setShowAddTaskForm] = useState(false);
  const [draggedTask, setDraggedTask] = useState(null);

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filters.highPriority && task.priority !== 'high') return false;
    if (filters.dueToday && !task.dueToday) return false;
    if (filters.assignedToMe && task.assignee !== 'You') return false;
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      return (
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower) ||
        task.assignee.toLowerCase().includes(searchLower) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    return true;
  });

  // Drag and drop handlers
  const handleDragStart = (e, taskId) => {
    setDraggedTask(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    if (draggedTask) {
      setTasks(tasks.map(task =>
        task.id === draggedTask ? { ...task, status: newStatus } : task
      ));
      setDraggedTask(null);
    }
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setShowTaskDrawer(true);
  };

  const handleTaskUpdate = (updatedTask) => {
    setTasks(tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-700">Tasks</h1>
          <p className="text-gray-600 mt-2">Manage and track all your tasks</p>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={filters.searchTerm}
                onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  viewMode === 'kanban' 
                    ? 'bg-white shadow-sm text-gray-700' 
                    : 'text-gray-600 hover:text-gray-700'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-gray-700' 
                    : 'text-gray-600 hover:text-gray-700'
                }`}
              >
                <ListTodo className="w-5 h-5" />
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilters({...filters, highPriority: !filters.highPriority})}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
                  filters.highPriority
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <AlertCircle className="w-4 h-4" />
                <span>High Priority</span>
              </button>
              <button
                onClick={() => setFilters({...filters, dueToday: !filters.dueToday})}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
                  filters.dueToday
                    ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Due Today</span>
              </button>
              <button
                onClick={() => setFilters({...filters, assignedToMe: !filters.assignedToMe})}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
                  filters.assignedToMe
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Assigned to Me</span>
              </button>
            </div>

            {/* Add Task Button */}
            <button
              onClick={() => setShowAddTaskForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Task
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tasks</p>
                <p className="text-2xl font-bold text-gray-700 mt-1">{tasks.length}</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <ListTodo className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-2xl font-bold text-red-700 mt-1">
                  {tasks.filter(t => t.priority === 'high').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Due Today</p>
                <p className="text-2xl font-bold text-orange-700 mt-1">
                  {tasks.filter(t => t.dueToday).length}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-700 mt-1">
                  {tasks.filter(t => t.status === 'completed').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Task View */}
        {viewMode === 'kanban' ? (
          <KanbanBoard
            tasks={filteredTasks}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onTaskClick={handleTaskClick}
          />
        ) : (
          <ListView
            tasks={filteredTasks}
            onTaskClick={handleTaskClick}
          />
        )}

        {/* Task Details Drawer */}
        <TaskDetailsDrawer
          task={selectedTask}
          isOpen={showTaskDrawer}
          onClose={() => setShowTaskDrawer(false)}
          onUpdate={handleTaskUpdate}
        />

        {/* Add Task Form */}
        <AddTaskForm
          isOpen={showAddTaskForm}
          onClose={() => setShowAddTaskForm(false)}
          onAdd={handleAddTask}
        />
      </div>
    </div>
  );
};

export default TasksPage;