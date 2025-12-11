import React, { useState } from 'react';
import { Eye, Edit, Trash2, Plus, Filter, Search, ChevronDown } from 'lucide-react';
import ViewProjectModal from '../../Components/Projects/ViewProjects';
import EditProjectModal from '../../Components/Projects/EditProjects';
import AddProjectModal from '../../Components/Projects/AddProjects';

const ProjectsList = () => {
  // Sample initial data
  const initialProjects = [
    { id: 1, name: 'E-commerce Platform', status: 'Active', description: 'Online shopping website with payment integration', deadline: '2024-12-31', priority: 'High' },
    { id: 2, name: 'Mobile App Redesign', status: 'Completed', description: 'UI/UX overhaul for iOS and Android apps', deadline: '2024-10-15', priority: 'Medium' },
    { id: 3, name: 'Inventory System', status: 'On Hold', description: 'Warehouse management system upgrade', deadline: '2025-02-28', priority: 'High' },
    { id: 4, name: 'Customer Portal', status: 'Active', description: 'Client self-service dashboard', deadline: '2025-01-20', priority: 'Low' },
    { id: 5, name: 'Data Analytics Dashboard', status: 'Completed', description: 'Business intelligence and reporting tool', deadline: '2024-09-30', priority: 'Medium' },
    { id: 6, name: 'Marketing Website', status: 'Active', description: 'Corporate website with CMS', deadline: '2025-03-15', priority: 'High' },
  ];

  const [projects, setProjects] = useState(initialProjects);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });


   // Modal states
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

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

  // Filter and search projects
  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'All' || project.status === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Sort projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortConfig.key) {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
    }
    return 0;
  });

  // Handle sort
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Handle delete
  const handleDelete = (id) => {
    setProjects(projects.filter(project => project.id !== id));
    setShowDeleteConfirm(null);
  };

  // Handle add new project
  const handleAddNew = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  // Handle edit project
  const handleEditProject = (updatedProject) => {
    setProjects(projects.map(project =>
      project.id === updatedProject.id ? { ...project, ...updatedProject } : project
    ));
  };

  // Open view modal
  const openViewModal = (project) => {
    setSelectedProject(project);
    setViewModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (project) => {
    setSelectedProject(project);
    setEditModalOpen(true);
  };

  // Status count
  const statusCount = {
    All: projects.length,
    Active: projects.filter(p => p.status === 'Active').length,
    Completed: projects.filter(p => p.status === 'Completed').length,
    OnHold: projects.filter(p => p.status === 'On Hold').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-2">Manage and track all your projects in one place</p>
        </div>
        
{/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pb-5">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Projects</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{projects.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Filter className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-green-700 mt-1">
                  {projects.filter(p => p.status === 'Active').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-green-600 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-blue-700 mt-1">
                  {projects.filter(p => p.status === 'Completed').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              </div>
            </div>
          </div>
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Active', 'Completed', 'On Hold'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    filter === status
                      ? 'bg-blue-50 border-blue-200 text-blue-700'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span>{status}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    filter === status ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {statusCount[status]}
                  </span>
                </button>
              ))}
            </div>

            {/* Add New Button */}
            <button
              onClick={() => setAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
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
                  <th 
                    className="py-4 px-6 text-left cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700">Project Name</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        sortConfig.key === 'name' && sortConfig.direction === 'desc' ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </th>
                  <th 
                    className="py-4 px-6 text-left cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('status')}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700">Status</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        sortConfig.key === 'status' && sortConfig.direction === 'desc' ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Description</th>
                  <th 
                    className="py-4 px-6 text-left cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('priority')}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700">Priority</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        sortConfig.key === 'priority' && sortConfig.direction === 'desc' ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </th>
                  <th 
                    className="py-4 px-6 text-left cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('deadline')}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700">Deadline</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        sortConfig.key === 'deadline' && sortConfig.direction === 'desc' ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedProjects.length > 0 ? (
                  sortedProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-900">{project.name}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status]}`}>
                          {project.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600 max-w-xs">
                        <div className="line-clamp-2">{project.description}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${priorityColors[project.priority]}`}>
                          {project.priority}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {new Date(project.deadline).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                        <button
                            onClick={() => openViewModal(project)}
                            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View"
                        >
                            <Eye className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => openEditModal(project)}
                            className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Edit"
                        >
                            <Edit className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(project.id)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                        </div>
                    </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-8 px-6 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                          <Search className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-lg font-medium">No projects found</p>
                        <p className="text-gray-500 mt-1">Try adjusting your search or filter</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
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
                          {projects.find(p => p.id === showDeleteConfirm)?.name}
                        </span>? This will permanently remove the project and all associated data.
                      </p>
                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => setShowDeleteConfirm(null)}
                          className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleDelete(showDeleteConfirm)}
                          className="px-4 py-2.5 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
                        >
                          Delete Project
                        </button>
                      </div>
                    </div>
                  </div>
                )}


        <ViewProjectModal
          project={selectedProject}
          isOpen={viewModalOpen}
          onClose={() => setViewModalOpen(false)}
        />

        {/* Edit Modal */}
        <EditProjectModal
          project={selectedProject}
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          onSave={handleEditProject}
        />

        {/* Add Project Modal */}
        <AddProjectModal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onAdd={handleAddNew}
        />
      </div>
    </div>
  );
};

export default ProjectsList;