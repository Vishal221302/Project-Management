import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Edit, 
  Trash2, 
  Plus, 
  Filter, 
  Search, 
  ChevronDown, 
  X,
  Users,
  Calendar,
  Folder,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Upload,
  MessageSquare,
  MoreVertical,
  Share2,
  Star,
  Target,
  TrendingUp,
  BarChart3,
  Activity,
  ListChecks,
  File,
  History,
  ArrowLeft,
  UserPlus,
  Paperclip,
  Globe,
  Tag,
  DollarSign,
  Settings,
  RefreshCw,
  Save
} from 'lucide-react';

// Projects List Page Component
const ProjectsListPage = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectDetails, setShowProjectDetails] = useState(false);

  // Sample initial data
  const initialProjects = [
    {
      id: 1,
      name: 'E-commerce Platform',
      client: 'TechCorp Inc.',
      startDate: '2024-10-15',
      endDate: '2024-12-31',
      status: 'Active',
      team: ['Sarah Johnson', 'Michael Chen', 'Emma Thompson'],
      progress: 65,
      budget: 50000,
      description: 'Online shopping website with payment integration',
      priority: 'High',
      category: 'Web Development'
    },
    {
      id: 2,
      name: 'Mobile App Redesign',
      client: 'Innovate Solutions',
      startDate: '2024-09-01',
      endDate: '2024-10-15',
      status: 'Completed',
      team: ['David Wilson', 'Alex Brown'],
      progress: 100,
      budget: 35000,
      description: 'UI/UX overhaul for iOS and Android apps',
      priority: 'Medium',
      category: 'Mobile'
    },
    {
      id: 3,
      name: 'Inventory System',
      client: 'Logistics Pro',
      startDate: '2024-11-01',
      endDate: '2025-02-28',
      status: 'On Hold',
      team: ['Michael Chen', 'Emma Thompson'],
      progress: 10,
      budget: 75000,
      description: 'Warehouse management system upgrade',
      priority: 'High',
      category: 'Internal Tools'
    },
    {
      id: 4,
      name: 'Customer Portal',
      client: 'Service First',
      startDate: '2024-10-20',
      endDate: '2025-01-20',
      status: 'Active',
      team: ['Sarah Johnson', 'David Wilson'],
      progress: 45,
      budget: 25000,
      description: 'Client self-service dashboard',
      priority: 'Low',
      category: 'Web Development'
    },
    {
      id: 5,
      name: 'Data Analytics Dashboard',
      client: 'Business Insights',
      startDate: '2024-08-01',
      endDate: '2024-09-30',
      status: 'Completed',
      team: ['Alex Brown', 'Emma Thompson'],
      progress: 100,
      budget: 45000,
      description: 'Business intelligence and reporting tool',
      priority: 'Medium',
      category: 'Data Analytics'
    }
  ];

  useEffect(() => {
    setProjects(initialProjects);
  }, []);

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'All' || project.status === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Handle delete project
  const handleDeleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
    setShowDeleteModal(null);
    console.log(`Project deleted: ${id}`);
    alert('Project deleted successfully!');
  };

  // Handle add/edit project
  const handleSaveProject = (projectData) => {
    if (editingProject) {
      // Update existing project
      setProjects(projects.map(p => 
        p.id === editingProject.id ? { ...p, ...projectData } : p
      ));
      console.log('Project updated:', projectData);
      alert('Project updated successfully!');
    } else {
      // Add new project
      const newProject = {
        id: Date.now(),
        ...projectData,
        status: 'Active',
        progress: 0,
        team: []
      };
      setProjects([newProject, ...projects]);
      console.log('Project added:', newProject);
      alert('Project created successfully!');
    }
    setShowProjectForm(false);
    setEditingProject(null);
  };

  // Open project details
  const openProjectDetails = (project) => {
    setSelectedProject(project);
    setShowProjectDetails(true);
  };

  // Open edit form
  const openEditForm = (project) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  // Status colors
  const statusColors = {
    'Active': 'bg-green-100 text-green-800',
    'Completed': 'bg-blue-100 text-blue-800',
    'On Hold': 'bg-yellow-100 text-yellow-800'
  };

  // Priority colors
  const priorityColors = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-orange-100 text-orange-800',
    'Low': 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-700">Projects</h1>
          <p className="text-gray-600 mt-2">Manage and track all your projects in one place</p>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Active', 'Completed', 'On Hold'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors ${
                    filter === status
                      ? 'bg-orange-50 border-orange-200 text-orange-700'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span>{status}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    filter === status ? 'bg-orange-100' : 'bg-gray-100'
                  }`}>
                    {status === 'All' ? projects.length : projects.filter(p => p.status === status).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Add New Button */}
            <button
              onClick={() => {
                setEditingProject(null);
                setShowProjectForm(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add New Project
            </button>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Project Name</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Client</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Timeline</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Status</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Team Assigned</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Progress</th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-700">{project.name}</div>
                      <div className="text-sm text-gray-500">{project.description}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-700">{project.client}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(project.startDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(project.endDate).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status]}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex -space-x-2">
                        {project.team.slice(0, 3).map((member, index) => (
                          <div key={index} className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
                        ))}
                        {project.team.length > 3 && (
                          <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-xs text-gray-600">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-orange-600"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openProjectDetails(project)}
                          className="p-2 text-gray-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditForm(project)}
                          className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setShowDeleteModal(project.id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Project Form */}
        <ProjectForm
          isOpen={showProjectForm}
          onClose={() => {
            setShowProjectForm(false);
            setEditingProject(null);
          }}
          onSave={handleSaveProject}
          project={editingProject}
        />

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Delete Project</h3>
                  <p className="text-gray-600 text-sm">This action cannot be undone</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Are you sure you want to delete <span className="font-semibold">
                  {projects.find(p => p.id === showDeleteModal)?.name}
                </span>? This will permanently remove the project and all associated data.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteProject(showDeleteModal)}
                  className="px-4 py-2.5 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
                >
                  Delete Project
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Project Details Page */}
        <ProjectDetailsPage
          project={selectedProject}
          isOpen={showProjectDetails}
          onClose={() => {
            setShowProjectDetails(false);
            setSelectedProject(null);
          }}
          onUpdate={handleSaveProject}
          onDelete={(id) => {
            handleDeleteProject(id);
            setShowProjectDetails(false);
          }}
        />
      </div>
    </div>
  );
};

// Project Form Component
const ProjectForm = ({ isOpen, onClose, onSave, project }) => {
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    priority: 'Medium',
    category: 'Web Development',
    status: 'Active'
  });

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name || '',
        client: project.client || '',
        description: project.description || '',
        startDate: project.startDate || '',
        endDate: project.endDate || '',
        budget: project.budget || '',
        priority: project.priority || 'Medium',
        category: project.category || 'Web Development',
        status: project.status || 'Active'
      });
    } else {
      setFormData({
        name: '',
        client: '',
        description: '',
        startDate: '',
        endDate: '',
        budget: '',
        priority: 'Medium',
        category: 'Web Development',
        status: 'Active'
      });
    }
  }, [project]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-700">
                {project ? 'Edit Project' : 'Create New Project'}
              </h2>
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
            {/* Project Name & Client */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client *
                </label>
                <input
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
                required
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date *
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date *
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Budget & Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            {/* Category & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Internal Tools">Internal Tools</option>
                  <option value="Data Analytics">Data Analytics</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                </select>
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
                className="flex items-center gap-2 px-6 py-3 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
              >
                {project ? <Save className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                {project ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Project Details Page Component
const ProjectDetailsPage = ({ project, isOpen, onClose, onUpdate, onDelete }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [milestones, setMilestones] = useState([
    { id: 1, title: 'Project Kickoff', date: '2024-10-15', status: 'completed' },
    { id: 2, title: 'UI/UX Design Finalized', date: '2024-10-30', status: 'completed' },
    { id: 3, title: 'Backend Development', date: '2024-11-20', status: 'in-progress' },
    { id: 4, title: 'Frontend Development', date: '2024-12-10', status: 'pending' },
    { id: 5, title: 'Testing Phase', date: '2024-12-20', status: 'pending' }
  ]);
  
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Homepage Layout', assignee: 'Sarah Johnson', dueDate: '2024-11-15', status: 'completed' },
    { id: 2, title: 'Implement Payment Gateway', assignee: 'Michael Chen', dueDate: '2024-11-20', status: 'in-progress' },
    { id: 3, title: 'Database Schema Design', assignee: 'David Wilson', dueDate: '2024-11-10', status: 'completed' },
    { id: 4, title: 'Mobile App UI Development', assignee: 'Emma Thompson', dueDate: '2024-11-25', status: 'in-progress' }
  ]);

  const [files, setFiles] = useState([
    { id: 1, name: 'Project Requirements.pdf', type: 'pdf', size: '2.4 MB', uploaded: '2024-10-16' },
    { id: 2, name: 'Wireframes.fig', type: 'figma', size: '4.8 MB', uploaded: '2024-10-18' },
    { id: 3, name: 'Database Schema.sql', type: 'database', size: '1.2 MB', uploaded: '2024-10-20' }
  ]);

  const [activities, setActivities] = useState([
    { id: 1, user: 'Sarah Johnson', action: 'created the project', time: '2 hours ago' },
    { id: 2, user: 'Michael Chen', action: 'uploaded new design files', time: '4 hours ago' },
    { id: 3, user: 'David Wilson', action: 'completed backend setup', time: '1 day ago' }
  ]);

  const [notes, setNotes] = useState([
    { id: 1, content: 'Need to discuss payment gateway options with client', date: '2024-10-20' },
    { id: 2, content: 'Mobile app designs need client approval before development', date: '2024-10-18' }
  ]);

  const [newNote, setNewNote] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!isOpen || !project) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
    { id: 'milestones', label: 'Milestones', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'team', label: 'Team', icon: <Users className="w-4 h-4" /> },
    { id: 'files', label: 'Files', icon: <File className="w-4 h-4" /> },
    { id: 'activity', label: 'Activity', icon: <History className="w-4 h-4" /> }
  ];

  const statusColors = {
    'Active': 'bg-green-100 text-green-800',
    'Completed': 'bg-blue-100 text-blue-800',
    'On Hold': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800',
    'in-progress': 'bg-orange-100 text-orange-700',
    'pending': 'bg-gray-100 text-gray-600'
  };

  const priorityColors = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-orange-100 text-orange-800',
    'Low': 'bg-gray-100 text-gray-800'
  };

  const handleAddMilestone = () => {
    const newMilestone = {
      id: Date.now(),
      title: 'New Milestone',
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setMilestones([...milestones, newMilestone]);
    console.log('Milestone added:', newMilestone);
    alert('New milestone added!');
  };

  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      title: 'New Task',
      assignee: 'Unassigned',
      dueDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setTasks([...tasks, newTask]);
    console.log('Task added:', newTask);
    alert('New task added!');
  };

  const handleUploadFile = () => {
    console.log('Opening file upload dialog');
    alert('File upload dialog would open here');
  };

  const handleAddTeamMember = () => {
    console.log('Opening team member add dialog');
    alert('Add team member dialog would open here');
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now(),
        content: newNote,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      setNotes([note, ...notes]);
      setNewNote('');
      console.log('Note added:', note);
    }
  };

  const handleDeleteProject = () => {
    onDelete(project.id);
    setShowDeleteConfirm(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 text-gray-700 hover:text-orange-700 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Back to Projects
                  </button>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-700">{project.name}</h1>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status]}`}>
                        {project.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[project.priority]}`}>
                        {project.priority} Priority
                      </span>
                      <span className="text-sm text-gray-600">Client: {project.client}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-4 md:mt-0">
                    <button
                      onClick={() => onUpdate(project)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar Widget */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-700">Project Progress</span>
                    <span className="font-bold text-gray-700">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full bg-orange-600 transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>Start: {new Date(project.startDate).toLocaleDateString()}</span>
                    <span>End: {new Date(project.endDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Budget</div>
                    <div className="text-lg font-bold text-gray-700 mt-1">${project.budget}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Tasks</div>
                    <div className="text-lg font-bold text-gray-700 mt-1">{tasks.length}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Team</div>
                    <div className="text-lg font-bold text-gray-700 mt-1">{project.team.length}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Days Left</div>
                    <div className="text-lg font-bold text-gray-700 mt-1">
                      {Math.ceil((new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm mb-6">
            <div className="border-b border-gray-200">
              <div className="flex overflow-x-auto">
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
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Project Description</h3>
                      <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">{project.description}</p>
                    </div>

                    {/* Key Objectives */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Key Objectives</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">Implement secure payment gateway integration</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">Develop responsive mobile-first design</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
                          <span className="text-gray-700">Integrate with third-party APIs</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
                          <span className="text-gray-700">Implement real-time notifications</span>
                        </li>
                      </ul>
                    </div>

                    {/* Timeline Widget */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Project Timeline</h3>
                      <div className="space-y-4">
                        {milestones.slice(0, 3).map((milestone) => (
                          <div key={milestone.id} className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              milestone.status === 'completed' ? 'bg-green-100' :
                              milestone.status === 'in-progress' ? 'bg-orange-100' : 'bg-gray-100'
                            }`}>
                              {milestone.status === 'completed' ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : milestone.status === 'in-progress' ? (
                                <Clock className="w-4 h-4 text-orange-600" />
                              ) : (
                                <Clock className="w-4 h-4 text-gray-400" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-700">{milestone.title}</div>
                              <div className="text-sm text-gray-500">{milestone.date}</div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[milestone.status]}`}>
                              {milestone.status === 'in-progress' ? 'In Progress' : milestone.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Widgets */}
                  <div className="space-y-6">
                    {/* Notes Widget */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-700">Quick Notes</h3>
                        <button
                          onClick={handleAddNote}
                          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
                        >
                          Add
                        </button>
                      </div>
                      <div className="mb-4">
                        <textarea
                          value={newNote}
                          onChange={(e) => setNewNote(e.target.value)}
                          placeholder="Add a note..."
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
                          rows="3"
                        />
                      </div>
                      <div className="space-y-3">
                        {notes.map((note) => (
                          <div key={note.id} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">{note.content}</p>
                            <p className="text-xs text-gray-500 mt-2">{note.date}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="font-semibold text-gray-700 mb-4">Recent Activity</h3>
                      <div className="space-y-4">
                        {activities.map((activity) => (
                          <div key={activity.id} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="text-sm text-gray-700">
                                <span className="font-medium">{activity.user}</span> {activity.action}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'milestones' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-700">Project Milestones</h3>
                    <button
                      onClick={handleAddMilestone}
                      className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                    >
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
                              <Clock className="w-5 h-5 text-orange-600" />
                            ) : (
                              <div className="w-5 h-5 bg-gray-300 rounded-full" />
                            )}
                          </div>
                          {index < milestones.length - 1 && (
                            <div className="w-0.5 h-16 bg-gray-200 flex-1 mt-2"></div>
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-700">{milestone.title}</h4>
                            <span className="text-sm text-gray-500">{milestone.date}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[milestone.status]}`}>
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
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-700">Project Tasks</h3>
                    <button
                      onClick={handleAddTask}
                      className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                    >
                      <Plus className="w-4 h-4" />
                      Add Task
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {tasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            task.status === 'completed' ? 'bg-green-500' :
                            task.status === 'in-progress' ? 'bg-orange-500' : 'bg-gray-300'
                          }`}></div>
                          <div>
                            <h4 className="font-medium text-gray-700">{task.title}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>{task.assignee}</span>
                              <span>Due: {task.dueDate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[task.status]}`}>
                            {task.status === 'in-progress' ? 'In Progress' : task.status}
                          </span>
                          <div className="flex items-center gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <Edit className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <Trash2 className="w-4 h-4 text-gray-500" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'team' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-700">Team Members</h3>
                    <button
                      onClick={handleAddTeamMember}
                      className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                    >
                      <UserPlus className="w-4 h-4" />
                      Add Member
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {project.team.map((member, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-orange-300 transition-colors">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                          <div>
                            <h4 className="font-semibold text-gray-700">{member}</h4>
                            <p className="text-sm text-gray-600">Team Member</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MessageSquare className="w-4 h-4" />
                            Send Message
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-600">Active</span>
                            <button className="text-sm text-orange-700 hover:text-orange-800 font-medium">
                              View Profile
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'files' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-700">Files & Documents</h3>
                    <button
                      onClick={handleUploadFile}
                      className="flex items-center gap-2 px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Files
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {files.map((file) => (
                      <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-gray-500" />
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
                          <button className="p-2 hover:bg-gray-100 rounded-lg" title="Download">
                            <Download className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg" title="Share">
                            <Share2 className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg" title="More">
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-700">Activity Log</h3>
                  
                  <div className="space-y-4">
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
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Delete Project</h3>
                <p className="text-gray-600 text-sm">This action cannot be undone</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <span className="font-semibold">{project.name}</span>? 
              This will permanently remove the project and all associated data.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteProject}
                className="px-4 py-2.5 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsListPage;