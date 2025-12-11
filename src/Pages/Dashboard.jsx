import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Folder,
  ListChecks,
  Activity,
  ChevronRight,
  MoreVertical,
  Eye,
  FileText,
  MessageSquare,
  UserPlus,
  Star,
  Target,
  Zap,
  Filter,
  Download,
  RefreshCw,
  Plus,
  X,
  ArrowUp,
  ArrowDown,
  Coffee,
  Briefcase,
  ChartBar,
  ChartPie,
  CalendarDays,
  History
} from 'lucide-react';

// Stat Card Component
const StatCard = ({ title, value, change, icon, trend = 'up', color = 'gray' }) => {
  const colors = {
    orange: { bg: 'bg-orange-100', text: 'text-orange-700', icon: 'text-orange-600' },
    green: { bg: 'bg-green-100', text: 'text-green-700', icon: 'text-green-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-700', icon: 'text-blue-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-700', icon: 'text-purple-600' },
    red: { bg: 'bg-red-100', text: 'text-red-700', icon: 'text-red-600' }
  };

  const handleCardClick = () => {
    console.log(`Clicked ${title} stat card`);
    alert(`Viewing detailed ${title} metrics`);
  };

  const handleTrendClick = (e) => {
    e.stopPropagation();
    console.log(`Viewing trend for ${title}`);
    alert(`Analyzing ${title} trend: ${change} ${trend === 'up' ? 'increase' : 'decrease'}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${colors[color].bg} rounded-xl flex items-center justify-center`}>
          {React.cloneElement(icon, { className: `w-6 h-6 ${colors[color].icon}` })}
        </div>
        <button 
          onClick={handleTrendClick}
          className={`flex items-center gap-1 px-2 py-1 rounded-lg ${trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
        >
          {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span className="text-xs font-medium">{change}</span>
        </button>
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-700">{value}</div>
        <div className="text-sm text-gray-600 mt-1">{title}</div>
      </div>
    </div>
  );
};

// Bar Chart Component
const BarChart = ({ title, data }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  
  const handleBarClick = (item) => {
    console.log(`Clicked on ${item.label}: ${item.value}`);
    alert(`${item.label}: ${item.value}% progress`);
  };

  const handleViewDetails = () => {
    console.log(`Viewing details for ${title}`);
    alert(`Opening detailed ${title} analysis`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <button 
          onClick={handleViewDetails}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <span className="text-sm font-semibold text-gray-700">{item.value}%</span>
            </div>
            <button
              onClick={() => handleBarClick(item)}
              className="w-full bg-gray-100 rounded-full h-3 overflow-hidden hover:opacity-90 transition-opacity"
            >
              <div
                className="h-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-700 transition-all duration-500"
                style={{ width: `${item.value}%` }}
              ></div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Pie Chart Component
const PieChart = ({ title, data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#EA580C', '#F97316', '#FB923C', '#FDBA74'];
  
  const handleSegmentClick = (item) => {
    console.log(`Clicked on ${item.label}: ${item.value} tasks`);
    alert(`${item.label}: ${item.value} tasks (${Math.round((item.value / total) * 100)}%)`);
  };

  const handleViewDetails = () => {
    console.log(`Viewing pie chart details for ${title}`);
    alert(`Opening ${title} breakdown`);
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
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="relative">
          <svg width="180" height="180" viewBox="0 0 100 100">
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
                </g>
              );
            }, 0)}
          </svg>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-2xl font-bold text-gray-700">{total}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
        </div>
        <div className="space-y-3 flex-1">
          {data.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
              onClick={() => handleSegmentClick(item)}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <div>
                  <div className="font-medium text-gray-700">{item.label}</div>
                  <div className="text-sm text-gray-500">{Math.round((item.value / total) * 100)}%</div>
                </div>
              </div>
              <div className="font-semibold text-gray-700">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Recent Timeline Component
const RecentTimeline = () => {
  const activities = [
    {
      id: 1,
      user: 'Sarah Johnson',
      action: 'completed the design review',
      project: 'Mobile App Redesign',
      time: '10 min ago',
      type: 'task',
      icon: <CheckCircle className="w-4 h-4 text-green-600" />
    },
    {
      id: 2,
      user: 'Michael Chen',
      action: 'uploaded new API documentation',
      project: 'E-commerce Platform',
      time: '25 min ago',
      type: 'file',
      icon: <FileText className="w-4 h-4 text-blue-600" />
    },
    {
      id: 3,
      user: 'Emma Thompson',
      action: 'commented on the wireframes',
      project: 'Customer Portal',
      time: '1 hour ago',
      type: 'comment',
      icon: <MessageSquare className="w-4 h-4 text-purple-600" />
    },
    {
      id: 4,
      user: 'David Wilson',
      action: 'joined the project team',
      project: 'Inventory System',
      time: '2 hours ago',
      type: 'team',
      icon: <UserPlus className="w-4 h-4 text-orange-600" />
    },
    {
      id: 5,
      user: 'Alex Brown',
      action: 'marked task as high priority',
      project: 'Data Analytics',
      time: '3 hours ago',
      type: 'priority',
      icon: <AlertCircle className="w-4 h-4 text-red-600" />
    }
  ];

  const handleActivityClick = (activity) => {
    console.log(`Clicked activity: ${activity.user} ${activity.action}`);
    alert(`${activity.user} ${activity.action}\nProject: ${activity.project}\nTime: ${activity.time}`);
  };

  const handleViewAll = () => {
    console.log('Viewing all activities');
    alert('Opening complete activity log');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Recent Activity</h3>
        <button 
          onClick={handleViewAll}
          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
        >
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={activity.id}
            onClick={() => handleActivityClick(activity)}
            className="flex gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                {activity.icon}
              </div>
              {index < activities.length - 1 && (
                <div className="w-0.5 h-4 bg-gray-200 mt-2"></div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.project}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Calendar Snapshot Component
const CalendarSnapshot = () => {
  const [currentDate] = useState(new Date());
  const events = [
    { id: 1, title: 'Team Standup', time: '9:00 AM', type: 'meeting' },
    { id: 2, title: 'Client Demo', time: '2:00 PM', type: 'meeting' },
    { id: 3, title: 'Task Deadline', time: '5:00 PM', type: 'deadline' },
    { id: 4, title: 'Sprint Review', time: '4:00 PM', type: 'meeting' }
  ];

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = currentDate.getDate();
  const currentDay = currentDate.getDay();

  const handleEventClick = (event) => {
    console.log(`Clicked event: ${event.title} at ${event.time}`);
    alert(`${event.title}\nTime: ${event.time}\nType: ${event.type}`);
  };

  const handleAddEvent = () => {
    console.log('Adding new event');
    alert('Opening event creation form');
  };

  const handleViewCalendar = () => {
    console.log('Viewing full calendar');
    alert('Opening full calendar view');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Calendar Snapshot</h3>
        <button 
          onClick={handleViewCalendar}
          className="text-sm text-orange-700 hover:text-orange-800 font-medium"
        >
          View Calendar
        </button>
      </div>

      {/* Current Date */}
      <div className="mb-6">
        <div className="text-2xl font-bold text-gray-700">
          {currentDate.toLocaleDateString('en-US', { weekday: 'long' })}
        </div>
        <div className="text-lg text-gray-600">
          {currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </div>

      {/* Mini Calendar */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {days.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
            {day}
          </div>
        ))}
        {Array.from({ length: 35 }).map((_, index) => {
          const day = index - 2;
          const isToday = day === today;
          const isCurrent = day >= 1 && day <= 30;
          
          return (
            <div 
              key={index}
              className={`text-center text-sm py-1 rounded ${isToday ? 'bg-orange-700 text-white' : isCurrent ? 'text-gray-700 hover:bg-gray-100 cursor-pointer' : 'text-gray-300'}`}
              onClick={() => isCurrent && console.log(`Clicked day ${day}`)}
            >
              {isCurrent || isToday ? (isToday ? today : day) : ''}
            </div>
          );
        })}
      </div>

      {/* Upcoming Events */}
      <div className="space-y-3">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-gray-700">Upcoming Events</h4>
          <button 
            onClick={handleAddEvent}
            className="p-1 text-gray-500 hover:text-orange-700"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        {events.map((event) => (
          <button
            key={event.id}
            onClick={() => handleEventClick(event)}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
          >
            <div className={`w-2 h-2 rounded-full ${
              event.type === 'meeting' ? 'bg-blue-500' : 'bg-red-500'
            }`}></div>
            <div className="flex-1">
              <div className="font-medium text-gray-700">{event.title}</div>
              <div className="text-sm text-gray-500">{event.time}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
};

// Today's Tasks Component
const TodaysTasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Review Meeting', project: 'Mobile App', time: '9:00 AM', completed: true },
    { id: 2, title: 'API Documentation', project: 'E-commerce', time: '11:00 AM', completed: true },
    { id: 3, title: 'Client Presentation', project: 'Customer Portal', time: '2:00 PM', completed: false },
    { id: 4, title: 'Code Review', project: 'Inventory System', time: '4:00 PM', completed: false }
  ]);

  const handleTaskToggle = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    const task = tasks.find(t => t.id === id);
    console.log(`Toggled task ${task.title} to ${!task.completed ? 'completed' : 'pending'}`);
  };

  const handleTaskClick = (task) => {
    console.log(`Clicked task: ${task.title}`);
    alert(`${task.title}\nProject: ${task.project}\nTime: ${task.time}\nStatus: ${task.completed ? 'Completed' : 'Pending'}`);
  };

  const handleAddTask = () => {
    console.log('Adding new task');
    alert('Opening task creation form');
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Today's Tasks</h3>
          <div className="text-sm text-gray-600">{completedCount} of {tasks.length} completed</div>
        </div>
        <button 
          onClick={handleAddTask}
          className="flex items-center gap-2 px-3 py-1.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 text-sm"
        >
          <Plus className="w-3 h-3" />
          Add Task
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => handleTaskClick(task)}
            className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleTaskToggle(task.id);
              }}
              className={`w-5 h-5 rounded border flex items-center justify-center ${
                task.completed 
                  ? 'bg-green-500 border-green-500' 
                  : 'border-gray-300 hover:border-green-500'
              }`}
            >
              {task.completed && <CheckCircle className="w-3 h-3 text-white" />}
            </button>
            <div className="flex-1">
              <div className={`font-medium ${task.completed ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                {task.title}
              </div>
              <div className="text-sm text-gray-500">{task.project}</div>
            </div>
            <div className="text-sm text-gray-500">{task.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Quick Actions Component
const QuickActions = () => {
  const actions = [
    { icon: <Plus className="w-5 h-5" />, label: 'New Project', color: 'bg-orange-100 text-orange-700' },
    { icon: <FileText className="w-5 h-5" />, label: 'Create Task', color: 'bg-blue-100 text-blue-700' },
    { icon: <Users className="w-5 h-5" />, label: 'Add Team', color: 'bg-green-100 text-green-700' },
    { icon: <ChartBar className="w-5 h-5" />, label: 'View Reports', color: 'bg-purple-100 text-purple-700' }
  ];

  const handleActionClick = (action) => {
    console.log(`Quick action: ${action.label}`);
    alert(`Opening ${action.label} functionality`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => handleActionClick(action)}
            className={`p-4 rounded-lg ${action.color} hover:opacity-90 transition-opacity flex flex-col items-center justify-center`}
          >
            {action.icon}
            <span className="text-sm font-medium mt-2">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const projectProgressData = [
    { label: 'E-commerce Platform', value: 65 },
    { label: 'Mobile App Redesign', value: 30 },
    { label: 'Customer Portal', value: 45 },
    { label: 'Inventory System', value: 10 }
  ];

  const taskStatusData = [
    { label: 'Completed', value: 156 },
    { label: 'In Progress', value: 42 },
    { label: 'Pending Review', value: 28 },
    { label: 'Not Started', value: 34 }
  ];

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    console.log(`Time range changed to: ${range}`);
    alert(`Loading data for ${range}`);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log('Refreshing dashboard data');
    setTimeout(() => {
      setIsRefreshing(false);
      alert('Dashboard data refreshed!');
    }, 1000);
  };

  const handleExport = () => {
    console.log('Exporting dashboard data');
    alert('Exporting dashboard report as PDF...');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-700">Dashboard</h1>
              <p className="text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => handleTimeRangeChange(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none cursor-pointer"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Projects"
            value="24"
            change="+12%"
            trend="up"
            icon={<Folder className="w-6 h-6" />}
            color="orange"
          />
          <StatCard
            title="Completed Projects"
            value="18"
            change="+8%"
            trend="up"
            icon={<CheckCircle className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Pending Tasks"
            value="42"
            change="-5%"
            trend="down"
            icon={<ListChecks className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Team Members"
            value="56"
            change="+15%"
            trend="up"
            icon={<Users className="w-6 h-6" />}
            color="purple"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BarChart
            title="Project Progress"
            data={projectProgressData}
          />
          <PieChart
            title="Task Status"
            data={taskStatusData}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <RecentTimeline />
            <TodaysTasks />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <CalendarSnapshot />
            <QuickActions />
            
            {/* Performance Metrics */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Productivity</span>
                    <span className="text-sm font-semibold text-gray-700">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-700" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Task Completion</span>
                    <span className="text-sm font-semibold text-gray-700">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="h-2 rounded-full bg-gradient-to-r from-green-500 to-green-700" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">On-time Delivery</span>
                    <span className="text-sm font-semibold text-gray-700">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-700" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-700">Team Activity</h3>
            <button 
              onClick={() => console.log('Viewing team activity details')}
              className="text-sm text-orange-700 hover:text-orange-800 font-medium"
            >
              View Team Dashboard
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Sarah Johnson', role: 'Project Manager', tasks: 12, completed: 10, avatarColor: 'bg-orange-500' },
              { name: 'Michael Chen', role: 'Lead Developer', tasks: 8, completed: 8, avatarColor: 'bg-blue-500' },
              { name: 'Emma Thompson', role: 'UI/UX Designer', tasks: 6, completed: 5, avatarColor: 'bg-purple-500' },
              { name: 'David Wilson', role: 'Backend Dev', tasks: 10, completed: 7, avatarColor: 'bg-green-500' }
            ].map((member, index) => (
              <button
                key={index}
                onClick={() => {
                  console.log(`Viewing ${member.name}'s activity`);
                  alert(`Viewing ${member.name}'s performance details`);
                }}
                className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold`}>
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700">{member.name}</div>
                    <div className="text-sm text-gray-600">{member.role}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Tasks</span>
                    <span className="font-semibold text-gray-700">{member.completed}/{member.tasks}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${member.completed === member.tasks ? 'bg-green-600' : 'bg-orange-600'}`}
                      style={{ width: `${(member.completed / member.tasks) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button 
            onClick={() => {
              console.log('Viewing dashboard tutorial');
              alert('Opening dashboard tutorial');
            }}
            className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Need Help?
          </button>
          <button 
            onClick={() => {
              console.log('Customizing dashboard');
              alert('Opening dashboard customization');
            }}
            className="px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            Customize Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;