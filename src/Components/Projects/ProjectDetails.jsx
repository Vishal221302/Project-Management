import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  FileText, 
  CheckCircle, 
  Clock, 
  Download,
  Upload,
  MessageSquare,
  MoreVertical,
  Edit,
  Share,
  AlertCircle,
  ChevronRight,
  Folder,
  UserPlus,
  Plus,
  TrendingUp,
  BarChart3,
  Activity,
  ListChecks,
  File,
  History
} from 'lucide-react';

// Overview Component
const OverviewSection = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Overview</h3>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
          <Edit className="w-4 h-4" />
          Edit
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Start Date</span>
            <Calendar className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-lg font-semibold text-gray-700">Oct 15, 2024</p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Deadline</span>
            <AlertCircle className="w-4 h-4 text-orange-700" />
          </div>
          <p className="text-lg font-semibold text-gray-700">Dec 31, 2024</p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Budget</span>
            <BarChart3 className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-lg font-semibold text-gray-700">$50,000</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">Project Description</h4>
          <p className="text-gray-600">
            E-commerce platform development with payment integration, inventory management system, 
            and customer portal. Includes mobile-responsive design and admin dashboard with analytics.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">Key Objectives</h4>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
              <span>Implement secure payment gateway</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
              <span>Develop inventory management system</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-orange-700 mt-0.5" />
              <span>Create customer support portal</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-orange-700 mt-0.5" />
              <span>Mobile app development</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// Milestones Component
const MilestonesSection = () => {
  const milestones = [
    { id: 1, title: 'Project Kickoff', date: 'Oct 15, 2024', status: 'completed' },
    { id: 2, title: 'UI/UX Design Finalized', date: 'Oct 30, 2024', status: 'completed' },
    { id: 3, title: 'Backend Development', date: 'Nov 20, 2024', status: 'in-progress' },
    { id: 4, title: 'Frontend Development', date: 'Dec 10, 2024', status: 'pending' },
    { id: 5, title: 'Testing Phase', date: 'Dec 20, 2024', status: 'pending' },
    { id: 6, title: 'Launch', date: 'Dec 31, 2024', status: 'pending' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-orange-100 text-orange-700';
      case 'pending': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Milestones</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          Add Milestone
        </button>
      </div>
      
      <div className="space-y-6">
        {milestones.map((milestone, index) => (
          <div key={milestone.id} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                milestone.status === 'completed' ? 'bg-green-100' :
                milestone.status === 'in-progress' ? 'bg-orange-100' : 'bg-gray-100'
              }`}>
                {milestone.status === 'completed' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : milestone.status === 'in-progress' ? (
                  <Clock className="w-5 h-5 text-orange-700" />
                ) : (
                  <div className="w-5 h-5 bg-gray-300 rounded-full" />
                )}
              </div>
              {index < milestones.length - 1 && (
                <div className="w-0.5 h-16 bg-gray-200 flex-1 mt-2" />
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-700">{milestone.title}</h4>
                <span className="text-sm text-gray-500">{milestone.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(milestone.status)}`}>
                  {milestone.status === 'completed' ? 'Completed' :
                   milestone.status === 'in-progress' ? 'In Progress' : 'Pending'}
                </span>
                <button className="text-sm text-orange-700 hover:text-orange-800 font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Tasks Component
const TasksSection = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Homepage Layout', assignee: 'Sarah Johnson', dueDate: 'Nov 15, 2024', status: 'completed', priority: 'medium' },
    { id: 2, title: 'Implement Payment Gateway', assignee: 'Michael Chen', dueDate: 'Nov 20, 2024', status: 'in-progress', priority: 'high' },
    { id: 3, title: 'Database Schema Design', assignee: 'David Wilson', dueDate: 'Nov 10, 2024', status: 'completed', priority: 'medium' },
    { id: 4, title: 'Mobile App UI Development', assignee: 'Emma Thompson', dueDate: 'Nov 25, 2024', status: 'in-progress', priority: 'high' },
    { id: 5, title: 'API Documentation', assignee: 'Alex Brown', dueDate: 'Nov 30, 2024', status: 'pending', priority: 'low' },
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-700';
      case 'low': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-orange-100 text-orange-700';
      case 'pending': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Tasks</h3>
        <div className="flex gap-3">
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none">
            <option>All Status</option>
            <option>Completed</option>
            <option>In Progress</option>
            <option>Pending</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Task</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Assignee</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Due Date</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Priority</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Status</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div className="font-medium text-gray-700">{task.title}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <span className="text-gray-600">{task.assignee}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600">{task.dueDate}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                    {task.status === 'in-progress' ? 'In Progress' : 
                     task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Team Assigned Component
const TeamSection = () => {
  const teamMembers = [
    { id: 1, name: 'Sarah Johnson', role: 'Project Manager', email: 'sarah@company.com', status: 'active' },
    { id: 2, name: 'Michael Chen', role: 'Lead Developer', email: 'michael@company.com', status: 'active' },
    { id: 3, name: 'David Wilson', role: 'Backend Developer', email: 'david@company.com', status: 'active' },
    { id: 4, name: 'Emma Thompson', role: 'Frontend Developer', email: 'emma@company.com', status: 'active' },
    { id: 5, name: 'Alex Brown', role: 'UI/UX Designer', email: 'alex@company.com', status: 'inactive' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Team Members</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors">
          <UserPlus className="w-4 h-4" />
          Add Member
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member) => (
          <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:border-orange-300 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div>
                <h4 className="font-semibold text-gray-700">{member.name}</h4>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MessageSquare className="w-4 h-4" />
                {member.email}
              </div>
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center gap-1 text-sm ${
                  member.status === 'active' ? 'text-green-600' : 'text-gray-500'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    member.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                  }`} />
                  {member.status === 'active' ? 'Active' : 'Inactive'}
                </span>
                <button className="text-sm text-orange-700 hover:text-orange-800 font-medium">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Files Component
const FilesSection = () => {
  const files = [
    { id: 1, name: 'Project Requirements.pdf', type: 'pdf', size: '2.4 MB', uploaded: 'Oct 16, 2024' },
    { id: 2, name: 'Wireframes.fig', type: 'figma', size: '4.8 MB', uploaded: 'Oct 18, 2024' },
    { id: 3, name: 'Database Schema.sql', type: 'database', size: '1.2 MB', uploaded: 'Oct 20, 2024' },
    { id: 4, name: 'UI Design Guide.pdf', type: 'pdf', size: '3.1 MB', uploaded: 'Oct 22, 2024' },
    { id: 5, name: 'API Documentation.md', type: 'document', size: '0.8 MB', uploaded: 'Oct 24, 2024' },
  ];

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-500" />;
      case 'figma': return <Folder className="w-5 h-5 text-orange-700" />;
      case 'database': return <BarChart3 className="w-5 h-5 text-blue-500" />;
      default: return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Files & Documents</h3>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            Download All
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors">
            <Upload className="w-4 h-4" />
            Upload Files
          </button>
        </div>
      </div>
      
      <div className="space-y-4">
        {files.map((file) => (
          <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                {getFileIcon(file.type)}
              </div>
              <div>
                <h4 className="font-medium text-gray-700">{file.name}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{file.size}</span>
                  <span>Uploaded {file.uploaded}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                <Download className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Share">
                <Share className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="More">
                <MoreVertical className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Activity Log Component
const ActivityLogSection = () => {
  const activities = [
    { id: 1, user: 'Sarah Johnson', action: 'created the project', time: '2 hours ago' },
    { id: 2, user: 'Michael Chen', action: 'uploaded new design files', time: '4 hours ago' },
    { id: 3, user: 'David Wilson', action: 'completed backend setup', time: '1 day ago' },
    { id: 4, user: 'Emma Thompson', action: 'updated project timeline', time: '2 days ago' },
    { id: 5, user: 'Sarah Johnson', action: 'added new team member', time: '3 days ago' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-700">Activity Log</h3>
        <button className="text-sm text-orange-700 hover:text-orange-800 font-medium">
          View All Activity
        </button>
      </div>
      
      <div className="space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full mt-1"></div>
            <div className="flex-1">
              <p className="text-gray-700">
                <span className="font-semibold">{activity.user}</span> {activity.action}
              </p>
              <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Progress Bar Widget
const ProgressBarWidget = () => {
  const progress = 65;
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Project Progress</h3>
        <span className="text-2xl font-bold text-gray-700">{progress}%</span>
      </div>
      
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-orange-700 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="text-lg font-bold text-gray-700">12</div>
          <div className="text-sm text-gray-600">Tasks Done</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-gray-700">8</div>
          <div className="text-sm text-gray-600">Tasks Left</div>
        </div>
      </div>
    </div>
  );
};

// Timeline Widget
const TimelineWidget = () => {
  const events = [
    { id: 1, title: 'Design Review', time: 'Today, 2:00 PM', type: 'meeting' },
    { id: 2, title: 'Client Feedback Due', time: 'Tomorrow, 10:00 AM', type: 'deadline' },
    { id: 3, title: 'Sprint Planning', time: 'Nov 25, 2024', type: 'meeting' },
    { id: 4, title: 'Beta Launch', time: 'Dec 10, 2024', type: 'milestone' },
  ];

  const getEventColor = (type) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'deadline': return 'bg-orange-100 text-orange-700';
      case 'milestone': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-6">Upcoming Events</h3>
      
      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="flex items-center gap-3">
            <div className="w-2 h-2 bg-orange-700 rounded-full"></div>
            <div className="flex-1">
              <p className="font-medium text-gray-700">{event.title}</p>
              <p className="text-sm text-gray-500">{event.time}</p>
            </div>
            <span className={`px-2 py-1 text-xs rounded-full ${getEventColor(event.type)}`}>
              {event.type}
            </span>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
        View Full Timeline
      </button>
    </div>
  );
};

// Notes Widget
const NotesWidget = () => {
  const [notes, setNotes] = useState([
    { id: 1, content: 'Need to discuss payment gateway options with client', date: 'Oct 20, 2024' },
    { id: 2, content: 'Mobile app designs need client approval before development', date: 'Oct 18, 2024' },
    { id: 3, content: 'Schedule team meeting for sprint planning next week', date: 'Oct 15, 2024' },
  ]);

  const [newNote, setNewNote] = useState('');

  const handleAddNote = () => {
    if (newNote.trim()) {
      setNotes([{
        id: notes.length + 1,
        content: newNote,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      }, ...notes]);
      setNewNote('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Notes</h3>
      
      <div className="mb-4">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Add a quick note..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
          rows="3"
        />
        <button
          onClick={handleAddNote}
          className="mt-2 w-full px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors"
        >
          Add Note
        </button>
      </div>
      
      <div className="space-y-4">
        {notes.map((note) => (
          <div key={note.id} className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700">{note.content}</p>
            <p className="text-sm text-gray-500 mt-2">{note.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Project Details Page
const ProjectDetails = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const project = {
    name: 'E-commerce Platform Development',
    status: 'Active',
    progress: 65
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
    { id: 'milestones', label: 'Milestones', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'team', label: 'Team', icon: <Users className="w-4 h-4" /> },
    { id: 'files', label: 'Files', icon: <File className="w-4 h-4" /> },
    { id: 'activity', label: 'Activity', icon: <History className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-gray-700 hover:text-orange-700 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                Back to Projects
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-700">{project.name}</h1>
                <div className="flex items-center gap-3 mt-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    {project.status}
                  </span>
                  <span className="text-sm text-gray-600">65% Complete</span>
                  <span className="text-sm text-gray-600">•</span>
                  <span className="text-sm text-gray-600">Due Dec 31, 2024</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                <Share className="w-4 h-4" />
                Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white hover:bg-orange-800 rounded-lg transition-colors">
                <Edit className="w-4 h-4" />
                Edit Project
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-gray-200 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'text-orange-700 border-b-2 border-orange-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'overview' && <OverviewSection />}
            {activeTab === 'milestones' && <MilestonesSection />}
            {activeTab === 'tasks' && <TasksSection />}
            {activeTab === 'team' && <TeamSection />}
            {activeTab === 'files' && <FilesSection />}
            {activeTab === 'activity' && <ActivityLogSection />}
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            <ProgressBarWidget />
            <TimelineWidget />
            <NotesWidget />
            
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Completed Tasks</span>
                  <span className="font-semibold text-gray-700">12/20</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Team Members</span>
                  <span className="font-semibold text-gray-700">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Days Remaining</span>
                  <span className="font-semibold text-gray-700">45</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Budget Used</span>
                  <span className="font-semibold text-gray-700">$35,200</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;