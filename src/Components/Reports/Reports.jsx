import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart,
  Activity,
  Target,
  Zap,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  RefreshCw,
  Eye,
  Share2,
  Printer,
  FileText,
  Award,
  Star,
  Coffee,
  Battery,
  Target as TargetIcon,
  Thermometer,
  Plus,
  X,
  Search,
  ArrowLeft,
  Edit,
  Trash2,
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Globe,
  MessageSquare
} from 'lucide-react';

// Custom Chart Components with working buttons
const BarChart = ({ title, data, color = '#EA580C' }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  
  const handleMoreClick = () => {
    console.log(`Viewing details for: ${title}`);
    alert(`Viewing detailed ${title} chart`);
  };

  const handleItemClick = (item) => {
    console.log(`Clicked on ${item.label}: ${item.value}%`);
    alert(`${item.label}: ${item.value}% progress`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <button 
          onClick={handleMoreClick}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="space-y-2 cursor-pointer"
            onClick={() => handleItemClick(item)}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <span className="text-sm font-semibold text-gray-700">{item.value}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-500 hover:opacity-80"
                style={{ width: `${(item.value / maxValue) * 100}%`, backgroundColor: color }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ title, data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#EA580C', '#F97316', '#FB923C', '#FDBA74'];
  
  const handleViewDetails = () => {
    console.log(`Viewing details for: ${title}`);
    alert(`Viewing detailed breakdown of ${title}`);
  };

  const handleSegmentClick = (item) => {
    console.log(`Clicked on ${item.label}: ${item.value} items`);
    alert(`${item.label}: ${item.value} items (${Math.round((item.value / total) * 100)}%)`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <button 
          onClick={handleViewDetails}
          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
        >
          View Details
        </button>
      </div>
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            {data.reduce((acc, item, index) => {
              const percentage = (item.value / total) * 100;
              const startAngle = acc;
              const endAngle = startAngle + (percentage * 3.6);
              
              const x1 = 50 + 40 * Math.cos((startAngle - 90) * (Math.PI / 180));
              const y1 = 50 + 40 * Math.sin((startAngle - 90) * (Math.PI / 180));
              const x2 = 50 + 40 * Math.cos((endAngle - 90) * (Math.PI / 180));
              const y2 = 50 + 40 * Math.sin((endAngle - 90) * (Math.PI / 180));
              
              const largeArc = percentage > 50 ? 1 : 0;
              
              const path = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`;
              
              return (
                <g 
                  key={index} 
                  onClick={() => handleSegmentClick(item)}
                  className="cursor-pointer hover:opacity-90"
                >
                  <path d={path} fill={colors[index % colors.length]} />
                  <text
                    x={50 + 25 * Math.cos(((startAngle + endAngle) / 2 - 90) * (Math.PI / 180))}
                    y={50 + 25 * Math.sin(((startAngle + endAngle) / 2 - 90) * (Math.PI / 180))}
                    textAnchor="middle"
                    alignmentBaseline="middle"
                    className="text-xs font-semibold fill-white"
                  >
                    {Math.round(percentage)}%
                  </text>
                </g>
              );
            }, 0)}
            <circle cx="50" cy="50" r="15" fill="white" />
          </svg>
        </div>
      </div>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
            onClick={() => handleSegmentClick(item)}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              ></div>
              <span className="text-sm text-gray-700">{item.label}</span>
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {item.value} ({Math.round((item.value / total) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const LineGraph = ({ title, data, color = '#EA580C' }) => {
  const [timeRange, setTimeRange] = useState('week');
  const maxValue = Math.max(...data.map(item => item.value));
  const points = data.map((item, index) => ({
    x: (index / (data.length - 1)) * 100,
    y: 100 - (item.value / maxValue) * 100
  }));
  
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    console.log(`Time range changed to: ${range}`);
    alert(`Loading data for ${range}`);
  };

  const handleDataPointClick = (item) => {
    console.log(`Clicked on ${item.label}: ${item.value}%`);
    alert(`${item.label}: ${item.value}% productivity`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleTimeRangeChange('week')}
            className={`px-3 py-1 text-sm rounded-lg ${timeRange === 'week' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Week
          </button>
          <button 
            onClick={() => handleTimeRangeChange('month')}
            className={`px-3 py-1 text-sm rounded-lg ${timeRange === 'month' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Month
          </button>
          <button 
            onClick={() => handleTimeRangeChange('quarter')}
            className={`px-3 py-1 text-sm rounded-lg ${timeRange === 'quarter' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Quarter
          </button>
        </div>
      </div>
      <div className="relative h-48">
        <svg width="100%" height="100%" viewBox="0 0 100 100" className="overflow-visible">
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#E5E7EB"
              strokeWidth="0.5"
              strokeDasharray="2"
            />
          ))}
          <path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="2"
              fill={color}
              stroke="white"
              strokeWidth="1.5"
              className="cursor-pointer hover:r-3"
              onClick={() => handleDataPointClick(data[index])}
            />
          ))}
          <path
            d={`${pathData} L 100 100 L 0 100 Z`}
            fill={color}
            fillOpacity="0.1"
          />
        </svg>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 mt-2">
          {data.map((item, index) => (
            <div 
              key={index} 
              className="text-center cursor-pointer hover:text-gray-700"
              onClick={() => handleDataPointClick(item)}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-gray-700">
              {data[data.length - 1].value}%
            </div>
            <div className="text-sm text-gray-600">Current Value</div>
          </div>
          <button 
            onClick={() => console.log('Viewing trend details')}
            className="flex items-center gap-1 text-green-600 hover:text-green-700"
          >
            <TrendingUp className="w-4 h-4" />
            <span className="font-semibold">12.5%</span>
            <span className="text-gray-600">from last week</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const DailyTimeline = ({ title, data }) => {
  const handleViewAll = () => {
    console.log('Viewing all timeline activities');
    alert('Opening full activity timeline');
  };

  const handleActivityClick = (activity) => {
    console.log(`Clicked activity: ${activity.title} at ${activity.time}`);
    alert(`${activity.title}\nTime: ${activity.time}\n${activity.description}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <button 
          onClick={handleViewAll}
          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
        >
          View All
        </button>
      </div>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="flex gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            onClick={() => handleActivityClick(item)}
          >
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                item.type === 'meeting' ? 'bg-blue-100 hover:bg-blue-200' :
                item.type === 'task' ? 'bg-green-100 hover:bg-green-200' :
                item.type === 'break' ? 'bg-yellow-100 hover:bg-yellow-200' : 
                'bg-orange-100 hover:bg-orange-200'
              }`}>
                {item.type === 'meeting' ? <Users className="w-5 h-5 text-blue-600" /> :
                 item.type === 'task' ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                 item.type === 'break' ? <Coffee className="w-5 h-5 text-yellow-600" /> :
                 <Activity className="w-5 h-5 text-orange-600" />}
              </div>
              {index < data.length - 1 && (
                <div className="w-0.5 h-8 bg-gray-200 flex-1 mt-2"></div>
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-gray-700">{item.title}</span>
                <span className="text-sm text-gray-500">{item.time}</span>
              </div>
              <p className="text-sm text-gray-600">{item.description}</p>
              {item.duration && (
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <Clock className="w-3 h-3" />
                  {item.duration}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// KPI Cards with working buttons
const KPICard = ({ title, value, change, icon, trend = 'up', color = 'gray', onClick }) => {
  const colors = {
    orange: { bg: 'bg-orange-100', text: 'text-orange-700', icon: 'text-orange-600' },
    green: { bg: 'bg-green-100', text: 'text-green-700', icon: 'text-green-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-700', icon: 'text-blue-600' },
    red: { bg: 'bg-red-100', text: 'text-red-700', icon: 'text-red-600' },
    gray: { bg: 'bg-gray-100', text: 'text-gray-700', icon: 'text-gray-600' }
  };

  const handleClick = () => {
    console.log(`Clicked KPI: ${title} - ${value}`);
    if (onClick) onClick();
    else alert(`${title}: ${value}\nChange: ${change} ${trend === 'up' ? 'increase' : 'decrease'}`);
  };

  const handleTrendClick = (e) => {
    e.stopPropagation();
    console.log(`Viewing trend for: ${title}`);
    alert(`Viewing detailed trend analysis for ${title}`);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-all"
      onClick={handleClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${colors[color].bg} rounded-xl flex items-center justify-center`}>
          {React.cloneElement(icon, { className: `w-6 h-6 ${colors[color].icon}` })}
        </div>
        <button 
          onClick={handleTrendClick}
          className={`flex items-center gap-1 ${trend === 'up' ? 'text-green-600 hover:text-green-700' : 'text-red-600 hover:text-red-700'}`}
        >
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-medium">{change}</span>
        </button>
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-700">{value}</div>
        <div className="text-sm text-gray-600 mt-1">{title}</div>
      </div>
    </div>
  );
};

// Team Performance Component with working buttons
const TeamPerformance = () => {
  const performanceData = [
    { name: 'Sarah Johnson', role: 'Project Manager', tasks: 45, completed: 42, rating: 4.8, productivity: 95 },
    { name: 'Michael Chen', role: 'Lead Developer', tasks: 38, completed: 36, rating: 4.9, productivity: 98 },
    { name: 'Emma Thompson', role: 'UI/UX Designer', tasks: 32, completed: 30, rating: 4.7, productivity: 92 },
    { name: 'David Wilson', role: 'Backend Developer', tasks: 40, completed: 35, rating: 4.6, productivity: 88 },
    { name: 'Alex Brown', role: 'DevOps Engineer', tasks: 28, completed: 26, rating: 4.8, productivity: 94 }
  ];

  const handleViewDetails = () => {
    console.log('Viewing detailed team performance');
    alert('Opening team performance dashboard');
  };

  const handleMemberClick = (member) => {
    console.log(`Clicked on team member: ${member.name}`);
    alert(`Viewing ${member.name}'s performance details\nRole: ${member.role}\nProductivity: ${member.productivity}%`);
  };

  const handleTaskClick = (member, e) => {
    e.stopPropagation();
    console.log(`Viewing tasks for: ${member.name}`);
    alert(`${member.name} has ${member.tasks} total tasks, ${member.completed} completed`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Team Performance</h3>
        <button 
          onClick={handleViewDetails}
          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
        >
          View Details
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Team Member</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Tasks</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Completed</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Rating</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Productivity</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {performanceData.map((member, index) => (
              <tr 
                key={index} 
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                onClick={() => handleMemberClick(member)}
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <div>
                      <div className="font-medium text-gray-700">{member.name}</div>
                      <div className="text-sm text-gray-500">{member.role}</div>
                    </div>
                  </div>
                </td>
                <td 
                  className="py-4 px-4 text-gray-700 hover:text-orange-700"
                  onClick={(e) => handleTaskClick(member, e)}
                >
                  {member.tasks}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-green-500"
                        style={{ width: `${(member.completed / member.tasks) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-700">{member.completed}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-medium text-gray-700">{member.rating}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-orange-600"
                        style={{ width: `${member.productivity}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-700">{member.productivity}%</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    member.productivity > 90 ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                    member.productivity > 80 ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' :
                    'bg-red-100 text-red-800 hover:bg-red-200'
                  }`}>
                    {member.productivity > 90 ? 'Excellent' :
                     member.productivity > 80 ? 'Good' : 'Needs Improvement'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Workload Chart Component with working buttons
const WorkloadChart = () => {
  const [viewMode, setViewMode] = useState('week');
  
  const workloadData = [
    { day: 'Mon', current: 65, previous: 58 },
    { day: 'Tue', current: 72, previous: 62 },
    { day: 'Wed', current: 68, previous: 59 },
    { day: 'Thu', current: 75, previous: 64 },
    { day: 'Fri', current: 70, previous: 61 },
    { day: 'Sat', current: 45, previous: 38 },
    { day: 'Sun', current: 30, previous: 25 }
  ];

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    console.log(`Changed view mode to: ${mode}`);
    alert(`Loading ${mode} workload data`);
  };

  const handleBarClick = (day, value) => {
    console.log(`Clicked on ${day}: ${value}% workload`);
    alert(`${day} workload: ${value}%`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Team Workload Trend</h3>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleViewModeChange('week')}
            className={`flex items-center gap-2 px-3 py-1 rounded-lg ${viewMode === 'week' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
            <span className="text-sm">This Week</span>
          </button>
          <button 
            onClick={() => handleViewModeChange('last-week')}
            className={`flex items-center gap-2 px-3 py-1 rounded-lg ${viewMode === 'last-week' ? 'bg-gray-100 text-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <span className="text-sm">Last Week</span>
          </button>
        </div>
      </div>
      <div className="h-64">
        <div className="flex h-full items-end justify-between">
          {workloadData.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="flex items-end gap-1">
                <div 
                  className="w-6 bg-gray-300 rounded-t cursor-pointer hover:opacity-80"
                  style={{ height: `${(item.previous / 100) * 200}px` }}
                  onClick={() => handleBarClick(item.day + ' (prev)', item.previous)}
                ></div>
                <div 
                  className="w-6 bg-orange-600 rounded-t cursor-pointer hover:opacity-80"
                  style={{ height: `${(item.current / 100) * 200}px` }}
                  onClick={() => handleBarClick(item.day, item.current)}
                ></div>
              </div>
              <span className="text-sm text-gray-600">{item.day}</span>
              <button 
                onClick={() => handleBarClick(item.day, item.current)}
                className="text-xs font-semibold text-gray-700 hover:text-orange-700"
              >
                {item.current}%
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Analytics Page with all working buttons
const ReportsPage = () => {
  const [dateRange, setDateRange] = useState('week');
  const [activeChart, setActiveChart] = useState('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const projectProgressData = [
    { label: 'E-commerce Platform', value: 65 },
    { label: 'Mobile App Redesign', value: 30 },
    { label: 'Customer Portal', value: 45 },
    { label: 'Inventory System', value: 10 },
    { label: 'Data Analytics', value: 90 }
  ];

  const taskDistributionData = [
    { label: 'Completed', value: 156 },
    { label: 'In Progress', value: 42 },
    { label: 'Pending Review', value: 28 },
    { label: 'Not Started', value: 34 }
  ];

  const productivityData = [
    { label: 'Mon', value: 65 },
    { label: 'Tue', value: 72 },
    { label: 'Wed', value: 68 },
    { label: 'Thu', value: 75 },
    { label: 'Fri', value: 70 },
    { label: 'Sat', value: 45 },
    { label: 'Sun', value: 30 }
  ];

  const dailyTimelineData = [
    {
      time: '9:00 AM',
      title: 'Team Standup',
      description: 'Daily team sync and progress update',
      type: 'meeting',
      duration: '30 min'
    },
    {
      time: '10:00 AM',
      title: 'Code Review',
      description: 'Review pull requests for e-commerce project',
      type: 'task',
      duration: '1.5 hours'
    },
    {
      time: '12:00 PM',
      title: 'Lunch Break',
      description: '',
      type: 'break'
    },
    {
      time: '1:30 PM',
      title: 'Client Meeting',
      description: 'Demo of new features for mobile app',
      type: 'meeting',
      duration: '1 hour'
    },
    {
      time: '3:00 PM',
      title: 'Feature Development',
      description: 'Work on payment gateway integration',
      type: 'work'
    }
  ];

  const productivityScore = 78;
  const taskCompletionRate = 86;
  const avgProjectProgress = 62;
  const teamWorkload = 72;

  const getProductivityStatus = (score) => {
    if (score >= 90) return { text: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { text: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 70) return { text: 'Average', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { text: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const productivityStatus = getProductivityStatus(productivityScore);

  const handleDateRangeChange = (range) => {
    setDateRange(range);
    console.log(`Date range changed to: ${range}`);
    alert(`Loading data for ${range}`);
  };

  const handleExport = () => {
    console.log('Exporting report data');
    alert('Exporting report as PDF...');
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log('Refreshing analytics data');
    setTimeout(() => {
      setIsRefreshing(false);
      alert('Data refreshed successfully!');
    }, 1000);
  };

  const handleChartTabClick = (tabId) => {
    setActiveChart(tabId);
    console.log(`Active chart tab: ${tabId}`);
  };

  const handleKPIProductivityClick = () => {
    console.log('Viewing detailed productivity metrics');
    alert('Opening productivity analysis dashboard');
  };

  const handleKPITaskCompletionClick = () => {
    console.log('Viewing task completion details');
    alert('Opening task completion report');
  };

  const handleKPIProjectProgressClick = () => {
    console.log('Viewing project progress details');
    alert('Opening project progress dashboard');
  };

  const handleKPIWorkloadClick = () => {
    console.log('Viewing team workload details');
    alert('Opening workload distribution report');
  };

  const handleInsightClick = (type) => {
    console.log(`Clicked on ${type} insight`);
    alert(`Viewing ${type} insights and recommendations`);
  };

  const chartTabs = [
    { id: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <TargetIcon className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'team', label: 'Team', icon: <Users className="w-4 h-4" /> },
    { id: 'productivity', label: 'Productivity', icon: <Zap className="w-4 h-4" /> },
    { id: 'timeline', label: 'Timeline', icon: <Clock className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-700">Analytics & Reports</h1>
              <p className="text-gray-600 mt-2">Track performance, productivity, and project metrics</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={dateRange}
                onChange={(e) => handleDateRangeChange(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none cursor-pointer"
              >
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Year to Date</option>
              </select>
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="w-5 h-5" />
                Export
              </button>
              <button 
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <KPICard
            title="Productivity Score"
            value={`${productivityScore}%`}
            change="+5.2%"
            trend="up"
            icon={<Zap className="w-6 h-6" />}
            color="orange"
            onClick={handleKPIProductivityClick}
          />
          <KPICard
            title="Task Completion Rate"
            value={`${taskCompletionRate}%`}
            change="+3.8%"
            trend="up"
            icon={<Target className="w-6 h-6" />}
            color="green"
            onClick={handleKPITaskCompletionClick}
          />
          <KPICard
            title="Avg. Project Progress"
            value={`${avgProjectProgress}%`}
            change="+2.4%"
            trend="up"
            icon={<TrendingUp className="w-6 h-6" />}
            color="blue"
            onClick={handleKPIProjectProgressClick}
          />
          <KPICard
            title="Team Workload"
            value={`${teamWorkload}%`}
            change="-1.5%"
            trend="down"
            icon={<Users className="w-6 h-6" />}
            color="red"
            onClick={handleKPIWorkloadClick}
          />
        </div>

        {/* Chart Navigation */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex overflow-x-auto space-x-4">
            {chartTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleChartTabClick(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg whitespace-nowrap transition-colors ${
                  activeChart === tab.id
                    ? 'bg-orange-700 text-white hover:bg-orange-800'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <LineGraph
            title="Productivity Trend"
            data={productivityData}
            color="#EA580C"
          />
          <PieChart
            title="Task Distribution"
            data={taskDistributionData}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <BarChart
            title="Project Progress"
            data={projectProgressData}
            color="#EA580C"
          />
          <WorkloadChart />
        </div>

        {/* Team Performance */}
        <div className="mb-6">
          <TeamPerformance />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <DailyTimeline
            title="Daily Activity Timeline"
            data={dailyTimelineData}
          />
          
          {/* Productivity Meter */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-700">Productivity Analysis</h3>
                <button 
                  onClick={() => console.log('Viewing productivity details')}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${productivityStatus.bg} ${productivityStatus.color} hover:opacity-80`}
                >
                  {productivityStatus.text}
                </button>
              </div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Overall Productivity Score</span>
                  <span className="text-lg font-bold text-gray-700">{productivityScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="h-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-700"
                    style={{ width: `${productivityScore}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Focus Time', value: '92%', onClick: () => alert('Viewing focus time analysis') },
                  { label: 'Task Accuracy', value: '88%', onClick: () => alert('Viewing task accuracy details') },
                  { label: 'On-time Delivery', value: '95%', onClick: () => alert('Viewing delivery performance') },
                  { label: 'Avg. Rating', value: '4.7', onClick: () => alert('Viewing quality ratings') }
                ].map((metric, index) => (
                  <button
                    key={index}
                    onClick={metric.onClick}
                    className="text-center p-2 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="text-2xl font-bold text-gray-700">{metric.value}</div>
                    <div className="text-sm text-gray-600">{metric.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Insights & Recommendations */}
        <div className="mt-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Insights & Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <button 
                onClick={() => handleInsightClick('Positive Trend')}
                className="p-4 bg-green-50 rounded-lg text-left hover:bg-green-100 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-semibold text-green-700">Positive Trend</span>
                </div>
                <p className="text-sm text-green-800">Task completion rate increased by 8% this week. Keep up the momentum!</p>
              </button>
              <button 
                onClick={() => handleInsightClick('Attention Needed')}
                className="p-4 bg-blue-50 rounded-lg text-left hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold text-blue-700">Attention Needed</span>
                </div>
                <p className="text-sm text-blue-800">Inventory System project progress is below target. Consider reallocating resources.</p>
              </button>
              <button 
                onClick={() => handleInsightClick('Optimization')}
                className="p-4 bg-orange-50 rounded-lg text-left hover:bg-orange-100 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-orange-600" />
                  <span className="font-semibold text-orange-700">Optimization</span>
                </div>
                <p className="text-sm text-orange-800">Team workload peaks on Thursdays. Consider balancing tasks throughout the week.</p>
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-end gap-3">
          <button 
            onClick={() => {
              console.log('Printing report');
              window.print();
            }}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="w-5 h-5" />
            Print Report
          </button>
          <button 
            onClick={() => {
              console.log('Sharing report');
              alert('Share this report via email or link');
            }}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
          <button 
            onClick={() => {
              console.log('Scheduling next report');
              alert('Schedule next report generation');
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            <Calendar className="w-5 h-5" />
            Schedule Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;