import React, { useState } from 'react';
import {
  Search,
  Filter,
  User,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  MapPin,
  Award,
  Users,
  ChevronRight,
  MoreVertical,
  Eye,
  Edit,
  MessageSquare,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  X,
  Plus,
  Download,
  Upload,
  Share2,
  Globe,
  Github,
  Twitter,
  Linkedin,
  FileText,
  BarChart3,
  Activity,
  Target,
  Zap,
  BookOpen,
  Coffee,
  Music,
  Camera,
  Code,
  Palette,
  Smartphone,
  Server,
  Database,
  Cloud
} from 'lucide-react';

// Team Members List Component
const TeamMembersList = ({ members, onMemberClick }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Member</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Role</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Skills</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Projects</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Workload</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Status</th>
              <th className="py-4 px-6 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                        {member.profileImage ? (
                          <img src={member.profileImage} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                            <User className="w-6 h-6 text-orange-700" />
                          </div>
                        )}
                      </div>
                      {member.isActive && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-700">{member.name}</div>
                      <div className="text-sm text-gray-500">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-700">{member.role}</span>
                    <span className="text-sm text-gray-500">{member.department}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex flex-wrap gap-2">
                    {member.skills.slice(0, 3).map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {skill}
                      </span>
                    ))}
                    {member.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
                        +{member.skills.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-700">{member.assignedProjects.length} projects</span>
                    <div className="flex flex-wrap gap-1">
                      {member.assignedProjects.slice(0, 2).map((project, index) => (
                        <span key={index} className="text-xs text-gray-500 truncate max-w-[80px]">
                          {project}
                        </span>
                      ))}
                      {member.assignedProjects.length > 2 && (
                        <span className="text-xs text-gray-500">+{member.assignedProjects.length - 2}</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            member.workload > 80 ? 'bg-red-500' :
                            member.workload > 60 ? 'bg-orange-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${member.workload}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className={`font-medium ${
                      member.workload > 80 ? 'text-red-700' :
                      member.workload > 60 ? 'text-orange-700' :
                      'text-gray-700'
                    }`}>
                      {member.workload}%
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    member.status === 'active' ? 'bg-green-100 text-green-800' :
                    member.status === 'on leave' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {member.status === 'active' ? (
                      <>
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Active
                      </>
                    ) : member.status === 'on leave' ? (
                      <>
                        <Clock className="w-3 h-3 mr-1" />
                        On Leave
                      </>
                    ) : 'Inactive'}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onMemberClick(member)}
                      className="p-2 text-gray-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors"
                      title="View Profile"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Message">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="More">
                      <MoreVertical className="w-4 h-4" />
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

// Single Member Profile Component
const MemberProfile = ({ member, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('info');

  if (!isOpen || !member) return null;

  const tabs = [
    { id: 'info', label: 'Info', icon: <User className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'hours', label: 'Hours', icon: <Clock className="w-4 h-4" /> },
    { id: 'activity', label: 'Activity', icon: <Activity className="w-4 h-4" /> }
  ];

  const getSkillIcon = (skill) => {
    const icons = {
      'React': <Code className="w-4 h-4" />,
      'Design': <Palette className="w-4 h-4" />,
      'Mobile': <Smartphone className="w-4 h-4" />,
      'Backend': <Server className="w-4 h-4" />,
      'Database': <Database className="w-4 h-4" />,
      'Cloud': <Cloud className="w-4 h-4" />,
      'UI/UX': <Palette className="w-4 h-4" />,
      'JavaScript': <Code className="w-4 h-4" />,
      'Python': <Code className="w-4 h-4" />,
      'DevOps': <Server className="w-4 h-4" />
    };
    return icons[skill] || <Code className="w-4 h-4" />;
  };

  const hobbiesIcons = {
    'Reading': <BookOpen className="w-4 h-4" />,
    'Coffee': <Coffee className="w-4 h-4" />,
    'Music': <Music className="w-4 h-4" />,
    'Photography': <Camera className="w-4 h-4" />,
    'Hiking': <Globe className="w-4 h-4" />
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Profile Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 bg-gray-300 rounded-2xl overflow-hidden">
                    {member.profileImage ? (
                      <img src={member.profileImage} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                        <User className="w-12 h-12 text-orange-700" />
                      </div>
                    )}
                  </div>
                  {member.isActive && (
                    <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-700">{member.name}</h1>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-lg font-semibold text-gray-600">{member.role}</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                        {member.department}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.status === 'active' ? 'bg-green-100 text-green-800' :
                        member.status === 'on leave' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {member.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-3">{member.bio}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-4 md:mt-0">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <MessageSquare className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    <button
                      onClick={onClose}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Projects</div>
                    <div className="text-2xl font-bold text-gray-700 mt-1">{member.stats.projects}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Completed Tasks</div>
                    <div className="text-2xl font-bold text-gray-700 mt-1">{member.stats.completedTasks}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Avg. Rating</div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-2xl font-bold text-gray-700">{member.stats.rating}</span>
                      <span className="text-sm text-gray-500">/5</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Workload</div>
                    <div className="text-2xl font-bold text-gray-700 mt-1">{member.workload}%</div>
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
              {activeTab === 'info' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Personal Info */}
                  <div className="lg:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm text-gray-600">Email</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.email}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Phone</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.phone}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Location</label>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm text-gray-600">Join Date</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.joinDate}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Employment Type</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Briefcase className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.employmentType}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">Reports To</label>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{member.reportsTo}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Skills & Expertise</h3>
                      <div className="flex flex-wrap gap-3">
                        {member.skills.map((skill, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg"
                          >
                            {getSkillIcon(skill)}
                            <span>{skill}</span>
                            <span className="text-xs text-gray-500 bg-white px-1.5 py-0.5 rounded">
                              {member.skillLevels[skill]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hobbies */}
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Hobbies & Interests</h3>
                      <div className="flex flex-wrap gap-3">
                        {member.hobbies.map((hobby, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 rounded-lg"
                          >
                            {hobbiesIcons[hobby] || <Coffee className="w-4 h-4" />}
                            <span>{hobby}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Social Links */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-700 mb-3">Social Links</h3>
                      <div className="space-y-2">
                        <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                          <Github className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                          <Linkedin className="w-4 h-4" />
                          <span>LinkedIn</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                          <Twitter className="w-4 h-4" />
                          <span>Twitter</span>
                        </a>
                      </div>
                    </div>

                    {/* Certifications */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-700 mb-3">Certifications</h3>
                      <div className="space-y-3">
                        {member.certifications.map((cert, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Award className="w-4 h-4 text-orange-700 mt-0.5" />
                            <div>
                              <div className="text-sm text-gray-700">{cert.name}</div>
                              <div className="text-xs text-gray-500">{cert.issued}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-700 mb-3">Languages</h3>
                      <div className="space-y-2">
                        {member.languages.map((lang, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">{lang.language}</span>
                            <span className={`px-2 py-1 rounded text-xs ${
                              lang.level === 'Native' ? 'bg-green-100 text-green-800' :
                              lang.level === 'Fluent' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {lang.level}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-4">
                  {member.assignedProjectsDetails.map((project, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-orange-300 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-700">{project.name}</h4>
                          <p className="text-sm text-gray-600">{project.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === 'active' ? 'bg-green-100 text-green-800' :
                          project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Role: {project.role}</span>
                          <span>•</span>
                          <span>Start: {project.startDate}</span>
                          <span>•</span>
                          <span>Due: {project.dueDate}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-700">{project.progress}% complete</span>
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-orange-700"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-4">
                  {member.tasks.map((task, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          task.priority === 'high' ? 'bg-red-500' :
                          task.priority === 'medium' ? 'bg-orange-500' :
                          'bg-green-500'
                        }`}></div>
                        <div>
                          <h4 className="font-medium text-gray-700">{task.title}</h4>
                          <p className="text-sm text-gray-600">{task.project}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          task.status === 'completed' ? 'bg-green-100 text-green-800' :
                          task.status === 'in-progress' ? 'bg-orange-100 text-orange-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {task.status}
                        </span>
                        <span className="text-sm text-gray-600">{task.dueDate}</span>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{task.timeSpent}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'hours' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Hours Summary */}
                  <div className="lg:col-span-2">
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Hours Worked This Month</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-700">{member.hours.monthly.total}</div>
                          <div className="text-sm text-gray-600">Total Hours</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-700">{member.hours.monthly.billable}</div>
                          <div className="text-sm text-gray-600">Billable Hours</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-7">{member.hours.monthly.overtime}</div>
                          <div className="text-sm text-gray-600">Overtime</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-orange-700">{member.hours.monthly.avgDaily}</div>
                          <div className="text-sm text-gray-600">Avg. Daily</div>
                        </div>
                      </div>
                    </div>

                    {/* Weekly Breakdown */}
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Weekly Breakdown</h3>
                    <div className="space-y-3">
                      {member.hours.weekly.map((week, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-700">{week.week}</div>
                            <div className="text-sm text-gray-600">{week.period}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-700">{week.total} hours</div>
                            <div className="text-sm text-gray-600">{week.billable} billable</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Productivity Stats */}
                  <div className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="font-semibold text-gray-700 mb-4">Productivity</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Task Completion</span>
                            <span>{member.productivity.taskCompletion}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-green-500"
                              style={{ width: `${member.productivity.taskCompletion}%` }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>On-time Delivery</span>
                            <span>{member.productivity.onTimeDelivery}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-blue-500"
                              style={{ width: `${member.productivity.onTimeDelivery}%` }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Code Quality</span>
                            <span>{member.productivity.codeQuality}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full bg-orange-500"
                              style={{ width: `${member.productivity.codeQuality}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="font-semibold text-gray-700 mb-4">Recent Logs</h3>
                      <div className="space-y-3">
                        {member.recentLogs.map((log, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <div className="flex-1">
                              <div className="text-sm text-gray-700">{log.action}</div>
                              <div className="text-xs text-gray-500">{log.time}</div>
                            </div>
                            <div className="text-sm text-gray-600">{log.duration}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-700">This Week</h3>
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tasks Completed</span>
                          <span className="font-semibold text-gray-700">12</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Hours Logged</span>
                          <span className="font-semibold text-gray-700">40</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Code Commits</span>
                          <span className="font-semibold text-gray-700">28</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-700">Achievements</h3>
                        <Award className="w-5 h-5 text-orange-700" />
                      </div>
                      <div className="space-y-3">
                        {member.achievements.map((achievement, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span className="text-sm text-gray-700">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-700">Upcoming</h3>
                        <Calendar className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="space-y-3">
                        {member.upcomingActivities.map((activity, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                              <Calendar className="w-4 h-4 text-gray-500" />
                            </div>
                            <div>
                              <div className="text-sm text-gray-700">{activity.title}</div>
                              <div className="text-xs text-gray-500">{activity.time}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Activity Timeline */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-700 mb-4">Recent Activity Timeline</h3>
                    <div className="space-y-4">
                      {member.activityTimeline.map((activity, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              activity.type === 'task' ? 'bg-green-100 text-green-700' :
                              activity.type === 'meeting' ? 'bg-blue-100 text-blue-700' :
                              activity.type === 'code' ? 'bg-orange-100 text-orange-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {activity.type === 'task' ? <CheckCircle className="w-4 h-4" /> :
                               activity.type === 'meeting' ? <Users className="w-4 h-4" /> :
                               activity.type === 'code' ? <Code className="w-4 h-4" /> :
                               <FileText className="w-4 h-4" />}
                            </div>
                            {index < member.activityTimeline.length - 1 && (
                              <div className="w-0.5 h-6 bg-gray-200 mt-2"></div>
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-gray-700">{activity.title}</span>
                              <span className="text-sm text-gray-500">{activity.time}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Member Form Component
const AddMemberForm = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    skills: [],
    newSkill: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMember = {
      id: Date.now(),
      ...formData,
      profileImage: null,
      assignedProjects: [],
      assignedProjectsDetails: [],
      workload: 0,
      status: 'active',
      isActive: true,
      stats: { projects: 0, completedTasks: 0, rating: 0 },
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      bio: '',
      location: '',
      employmentType: 'Full-time',
      reportsTo: '',
      skillLevels: {},
      hobbies: [],
      certifications: [],
      languages: [],
      hours: {
        monthly: { total: 0, billable: 0, overtime: 0, avgDaily: 0 },
        weekly: []
      },
      productivity: { taskCompletion: 0, onTimeDelivery: 0, codeQuality: 0 },
      recentLogs: [],
      achievements: [],
      upcomingActivities: [],
      activityTimeline: [],
      tasks: []
    };
    onAdd(newMember);
    onClose();
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: '',
      department: '',
      skills: [],
      newSkill: ''
    });
  };

  const addSkill = () => {
    if (formData.newSkill.trim() && !formData.skills.includes(formData.newSkill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, formData.newSkill.trim()],
        newSkill: ''
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-700">Add Team Member</h2>
              <button
                type="button"
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  required
                >
                  <option value="">Select Role</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="QA Engineer">QA Engineer</option>
                  <option value="Product Manager">Product Manager</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department *
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                required
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Product">Product</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={formData.newSkill}
                  onChange={(e) => setFormData({...formData, newSkill: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Add a skill and press Enter"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-3 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <span key={index} className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm">
                    {skill}
                    <button
                      type="button"
                      onClick={() => setFormData({
                        ...formData,
                        skills: formData.skills.filter((_, i) => i !== index)
                      })}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Photo
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 mb-1">Drag & drop or click to upload</p>
                <p className="text-sm text-gray-500">JPEG, PNG up to 5MB</p>
                <input type="file" className="hidden" />
              </div>
            </div>
          </div>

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
                Add Member
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main Team Page Component
const TeamPage = () => {
  const initialMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@company.com',
      phone: '+1 (555) 123-4567',
      role: 'Project Manager',
      department: 'Engineering',
      skills: ['Project Management', 'Agile', 'Scrum', 'Communication', 'Leadership'],
      skillLevels: { 'Project Management': 'Expert', 'Agile': 'Expert', 'Scrum': 'Advanced', 'Communication': 'Expert', 'Leadership': 'Expert' },
      assignedProjects: ['E-commerce Platform', 'Mobile App Redesign', 'Customer Portal'],
      assignedProjectsDetails: [
        { name: 'E-commerce Platform', description: 'Online shopping platform development', status: 'active', role: 'Project Lead', startDate: 'Oct 15', dueDate: 'Dec 31', progress: 65 },
        { name: 'Mobile App Redesign', description: 'UI/UX overhaul for mobile apps', status: 'active', role: 'Project Manager', startDate: 'Nov 1', dueDate: 'Jan 15', progress: 30 }
      ],
      workload: 85,
      status: 'active',
      isActive: true,
      bio: 'Experienced Project Manager with 8+ years in tech industry. Specialized in agile methodologies and cross-functional team leadership.',
      location: 'San Francisco, CA',
      employmentType: 'Full-time',
      joinDate: 'Jan 15, 2020',
      reportsTo: 'CTO',
      hobbies: ['Reading', 'Coffee', 'Hiking'],
      certifications: [
        { name: 'PMP Certified', issued: '2022' },
        { name: 'Scrum Master', issued: '2021' }
      ],
      languages: [
        { language: 'English', level: 'Native' },
        { language: 'Spanish', level: 'Fluent' }
      ],
      stats: { projects: 12, completedTasks: 156, rating: 4.8 },
      hours: {
        monthly: { total: 160, billable: 145, overtime: 15, avgDaily: 8 },
        weekly: [
          { week: 'Week 45', period: 'Nov 4-10', total: 42, billable: 38 },
          { week: 'Week 44', period: 'Oct 28-Nov 3', total: 40, billable: 36 },
          { week: 'Week 43', period: 'Oct 21-27', total: 38, billable: 35 }
        ]
      },
      productivity: { taskCompletion: 95, onTimeDelivery: 92, codeQuality: 88 },
      recentLogs: [
        { action: 'Project planning meeting', time: 'Today, 10:00 AM', duration: '2h' },
        { action: 'Code review session', time: 'Yesterday, 3:00 PM', duration: '1.5h' }
      ],
      achievements: ['Employee of the Month - Oct 2024', 'Project Delivery Excellence Award'],
      upcomingActivities: [
        { title: 'Client Demo', time: 'Tomorrow, 2:00 PM' },
        { title: 'Sprint Retrospective', time: 'Friday, 11:00 AM' }
      ],
      activityTimeline: [
        { type: 'task', title: 'Completed project planning', description: 'Finalized Q4 project roadmap', time: '2 hours ago' },
        { type: 'meeting', title: 'Team sync meeting', description: 'Weekly team coordination', time: '1 day ago' },
        { type: 'code', title: 'Code review completed', description: 'Reviewed 15 pull requests', time: '2 days ago' }
      ],
      tasks: [
        { title: 'Finalize Q4 Budget', project: 'E-commerce Platform', status: 'in-progress', dueDate: 'Nov 15', timeSpent: '4h', priority: 'high' },
        { title: 'Client Presentation', project: 'Mobile App', status: 'pending', dueDate: 'Nov 18', timeSpent: '2h', priority: 'medium' }
      ]
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael@company.com',
      phone: '+1 (555) 987-6543',
      role: 'Lead Developer',
      department: 'Engineering',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
      skillLevels: { 'React': 'Expert', 'Node.js': 'Expert', 'TypeScript': 'Advanced', 'AWS': 'Advanced', 'MongoDB': 'Expert' },
      assignedProjects: ['E-commerce Platform', 'API Gateway'],
      assignedProjectsDetails: [
        { name: 'E-commerce Platform', description: 'Online shopping platform development', status: 'active', role: 'Tech Lead', startDate: 'Oct 15', dueDate: 'Dec 31', progress: 65 },
        { name: 'API Gateway', description: 'Microservices API gateway', status: 'completed', role: 'Lead Developer', startDate: 'Sep 1', dueDate: 'Oct 30', progress: 100 }
      ],
      workload: 75,
      status: 'active',
      isActive: true,
      bio: 'Senior Full Stack Developer with expertise in modern JavaScript frameworks and cloud architecture.',
      location: 'New York, NY',
      employmentType: 'Full-time',
      joinDate: 'Mar 10, 2019',
      reportsTo: 'Sarah Johnson',
      hobbies: ['Music', 'Photography', 'Coffee'],
      certifications: [
        { name: 'AWS Solutions Architect', issued: '2023' },
        { name: 'React Expert Certification', issued: '2022' }
      ],
      languages: [
        { language: 'English', level: 'Native' },
        { language: 'Mandarin', level: 'Fluent' }
      ],
      stats: { projects: 8, completedTasks: 89, rating: 4.9 },
      hours: {
        monthly: { total: 175, billable: 160, overtime: 20, avgDaily: 8.5 },
        weekly: [
          { week: 'Week 45', period: 'Nov 4-10', total: 45, billable: 42 },
          { week: 'Week 44', period: 'Oct 28-Nov 3', total: 43, billable: 40 }
        ]
      }
    },
    {
      id: 3,
      name: 'Emma Thompson',
      email: 'emma@company.com',
      phone: '+1 (555) 456-7890',
      role: 'UI/UX Designer',
      department: 'Design',
      skills: ['Figma', 'Sketch', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
      skillLevels: { 'Figma': 'Expert', 'Sketch': 'Expert', 'Adobe Creative Suite': 'Advanced', 'Prototyping': 'Expert', 'User Research': 'Advanced' },
      assignedProjects: ['Mobile App Redesign', 'Customer Portal'],
      assignedProjectsDetails: [
        { name: 'Mobile App Redesign', description: 'UI/UX overhaul for mobile apps', status: 'active', role: 'Lead Designer', startDate: 'Nov 1', dueDate: 'Jan 15', progress: 30 },
        { name: 'Customer Portal', description: 'Client self-service dashboard', status: 'active', role: 'UI Designer', startDate: 'Oct 20', dueDate: 'Jan 20', progress: 45 }
      ],
      workload: 65,
      status: 'active',
      isActive: true,
      bio: 'Creative UI/UX Designer with 6 years of experience in digital product design and user experience research.',
      location: 'Austin, TX',
      employmentType: 'Full-time',
      joinDate: 'Jun 22, 2021',
      reportsTo: 'Sarah Johnson',
      hobbies: ['Painting', 'Hiking', 'Reading'],
      certifications: [
        { name: 'Google UX Design', issued: '2022' },
        { name: 'Adobe Certified Expert', issued: '2021' }
      ],
      languages: [
        { language: 'English', level: 'Native' },
        { language: 'French', level: 'Intermediate' }
      ],
      stats: { projects: 6, completedTasks: 72, rating: 4.7 },
      hours: {
        monthly: { total: 155, billable: 140, overtime: 10, avgDaily: 7.5 },
        weekly: [
          { week: 'Week 45', period: 'Nov 4-10', total: 40, billable: 36 },
          { week: 'Week 44', period: 'Oct 28-Nov 3', total: 38, billable: 35 }
        ]
      }
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'david@company.com',
      phone: '+1 (555) 234-5678',
      role: 'Backend Developer',
      department: 'Engineering',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
      skillLevels: { 'Python': 'Expert', 'Django': 'Expert', 'PostgreSQL': 'Advanced', 'Docker': 'Advanced', 'Kubernetes': 'Intermediate' },
      assignedProjects: ['E-commerce Platform', 'Inventory System'],
      assignedProjectsDetails: [
        { name: 'E-commerce Platform', description: 'Online shopping platform development', status: 'active', role: 'Backend Developer', startDate: 'Oct 15', dueDate: 'Dec 31', progress: 65 },
        { name: 'Inventory System', description: 'Warehouse management system', status: 'on hold', role: 'Backend Lead', startDate: 'Nov 15', dueDate: 'Feb 28', progress: 10 }
      ],
      workload: 70,
      status: 'on leave',
      isActive: false,
      bio: 'Backend specialist with focus on scalable systems and database architecture. 7+ years of experience.',
      location: 'Seattle, WA',
      employmentType: 'Full-time',
      joinDate: 'Aug 5, 2020',
      reportsTo: 'Michael Chen',
      hobbies: ['Coffee', 'Gaming', 'Photography'],
      certifications: [
        { name: 'Python Certified', issued: '2023' },
        { name: 'Docker Certified', issued: '2022' }
      ],
      languages: [
        { language: 'English', level: 'Native' },
        { language: 'German', level: 'Beginner' }
      ],
      stats: { projects: 5, completedTasks: 63, rating: 4.6 },
      hours: {
        monthly: { total: 145, billable: 130, overtime: 8, avgDaily: 7 },
        weekly: [
          { week: 'Week 45', period: 'Nov 4-10', total: 0, billable: 0 },
          { week: 'Week 44', period: 'Oct 28-Nov 3', total: 38, billable: 35 }
        ]
      }
    },
    {
      id: 5,
      name: 'Alex Brown',
      email: 'alex@company.com',
      phone: '+1 (555) 876-5432',
      role: 'DevOps Engineer',
      department: 'Engineering',
      skills: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD', 'Monitoring'],
      skillLevels: { 'AWS': 'Expert', 'Terraform': 'Advanced', 'Kubernetes': 'Advanced', 'CI/CD': 'Expert', 'Monitoring': 'Advanced' },
      assignedProjects: ['E-commerce Platform', 'Data Analytics'],
      assignedProjectsDetails: [
        { name: 'E-commerce Platform', description: 'Online shopping platform development', status: 'active', role: 'DevOps Engineer', startDate: 'Oct 15', dueDate: 'Dec 31', progress: 65 },
        { name: 'Data Analytics', description: 'Business intelligence platform', status: 'completed', role: 'Infrastructure Lead', startDate: 'Aug 1', dueDate: 'Sep 30', progress: 100 }
      ],
      workload: 60,
      status: 'active',
      isActive: true,
      bio: 'DevOps engineer specializing in cloud infrastructure, automation, and site reliability engineering.',
      location: 'Remote',
      employmentType: 'Contract',
      joinDate: 'Feb 14, 2023',
      reportsTo: 'Michael Chen',
      hobbies: ['Coffee', 'Music', 'Hiking'],
      certifications: [
        { name: 'AWS DevOps Pro', issued: '2023' },
        { name: 'Kubernetes Certified', issued: '2022' }
      ],
      languages: [
        { language: 'English', level: 'Native' },
        { language: 'Spanish', level: 'Intermediate' }
      ],
      stats: { projects: 4, completedTasks: 51, rating: 4.8 },
      hours: {
        monthly: { total: 160, billable: 150, overtime: 12, avgDaily: 8 },
        weekly: [
          { week: 'Week 45', period: 'Nov 4-10', total: 42, billable: 40 },
          { week: 'Week 44', period: 'Oct 28-Nov 3', total: 40, billable: 38 }
        ]
      }
    }
  ];

  const [members, setMembers] = useState(initialMembers);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showMemberProfile, setShowMemberProfile] = useState(false);
  const [showAddMemberForm, setShowAddMemberForm] = useState(false);

  const departments = ['All', 'Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'Operations'];
  const statuses = ['All', 'Active', 'On Leave', 'Inactive'];

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDepartment = departmentFilter === 'All' || member.department === departmentFilter;
    const matchesStatus = statusFilter === 'All' || member.status === statusFilter.toLowerCase();
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleMemberClick = (member) => {
    setSelectedMember(member);
    setShowMemberProfile(true);
  };

  const handleAddMember = (newMember) => {
    setMembers([newMember, ...members]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-700">Team</h1>
              <p className="text-gray-600 mt-2">Manage your team members and their assignments</p>
            </div>
            <button
              onClick={() => setShowAddMemberForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Team Member
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search team members by name, role, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>

            {/* Department Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Export Button */}
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Members</p>
                <p className="text-2xl font-bold text-gray-700 mt-1">{members.length}</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Now</p>
                <p className="text-2xl font-bold text-green-700 mt-1">
                  {members.filter(m => m.isActive).length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Engineering</p>
                <p className="text-2xl font-bold text-orange-700 mt-1">
                  {members.filter(m => m.department === 'Engineering').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Workload</p>
                <p className="text-2xl font-bold text-gray-700 mt-1">
                  {Math.round(members.reduce((sum, m) => sum + m.workload, 0) / members.length)}%
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Team Members List */}
        <TeamMembersList
          members={filteredMembers}
          onMemberClick={handleMemberClick}
        />

        {/* Member Profile */}
        <MemberProfile
          member={selectedMember}
          isOpen={showMemberProfile}
          onClose={() => setShowMemberProfile(false)}
        />

        {/* Add Member Form */}
        <AddMemberForm
          isOpen={showAddMemberForm}
          onClose={() => setShowAddMemberForm(false)}
          onAdd={handleAddMember}
        />
      </div>
    </div>
  );
};

export default TeamPage;