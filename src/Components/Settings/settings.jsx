import React, { useState } from 'react';
import {
  User,
  Bell,
  Moon,
  Sun,
  Shield,
  Palette,
  Folder,
  Key,
  Link2,
  Save,
  Camera,
  Mail,
  Lock,
  Globe,
  Download,
  Upload,
  Eye,
  EyeOff,
  ChevronRight,
  Check,
  X,
  Trash2,
  Plus,
  Edit2,
  Filter,
  Users,
  Clock,
  AlertCircle,
  Mail as MailIcon,
  Smartphone,
//   Desktop,
  Smartphone as Mobile,
  Volume2,
  Shield as ShieldIcon,
  Database,
  Cloud,
  Github,
  Slack,
//   Google,
  Zap,
  ShieldCheck,
  UserCheck,
  UserX,
  Wrench,
  Settings as SettingsIcon,
  LogOut,
  Computer,
  CircleCheck
} from 'lucide-react';

// Profile Settings Component
const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 123-4567',
    position: 'Project Manager',
    department: 'Engineering',
    bio: 'Experienced project manager with 8+ years in tech industry. Specializing in agile methodologies and cross-functional team leadership.',
    location: 'San Francisco, CA',
    timezone: 'Pacific Time (PT)'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState({...profile});

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
    console.log('Profile saved:', tempProfile);
    alert('Profile settings saved successfully!');
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempProfile(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = () => {
    console.log('Opening password change modal');
    alert('Password change functionality would open here');
  };

  const handleUploadPhoto = () => {
    console.log('Opening photo upload dialog');
    alert('Photo upload dialog would open here');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">Profile Settings</h3>
          <p className="text-gray-600 mt-1">Manage your personal information and account details</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            <Edit2 className="w-5 h-5" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Photo */}
        <div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo</label>
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-12 h-12 text-orange-700" />
                  </div>
                </div>
                <button
                  onClick={handleUploadPhoto}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-orange-700 text-white rounded-full flex items-center justify-center hover:bg-orange-800"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Recommended: Square JPG, PNG at least 400x400px</p>
                <button
                  onClick={handleUploadPhoto}
                  className="text-sm text-orange-700 hover:text-orange-800 font-medium"
                >
                  Upload new photo
                </button>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Security</label>
            <button
              onClick={handlePasswordChange}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-700">Password</div>
                  <div className="text-sm text-gray-600">Last changed 30 days ago</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Account Status */}
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-800">Account Verified</span>
            </div>
            <p className="text-sm text-green-700">Your account is fully verified and secure</p>
          </div>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={tempProfile.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">{profile.name}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={tempProfile.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              ) : (
                <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700">{profile.email}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={tempProfile.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">{profile.phone}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
              {isEditing ? (
                <input
                  type="text"
                  name="position"
                  value={tempProfile.position}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">{profile.position}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              {isEditing ? (
                <select
                  name="department"
                  value={tempProfile.department}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Product">Product</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Operations">Operations</option>
                </select>
              ) : (
                <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">{profile.department}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
              {isEditing ? (
                <select
                  name="timezone"
                  value={tempProfile.timezone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                >
                  <option value="Pacific Time (PT)">Pacific Time (PT)</option>
                  <option value="Mountain Time (MT)">Mountain Time (MT)</option>
                  <option value="Central Time (CT)">Central Time (CT)</option>
                  <option value="Eastern Time (ET)">Eastern Time (ET)</option>
                  <option value="GMT">GMT</option>
                  <option value="CET">Central European Time (CET)</option>
                </select>
              ) : (
                <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg">
                  <Globe className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700">{profile.timezone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            {isEditing ? (
              <textarea
                name="bio"
                value={tempProfile.bio}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
              />
            ) : (
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700 whitespace-pre-line">
                {profile.bio}
              </div>
            )}
          </div>

          {/* Location */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            {isEditing ? (
              <input
                type="text"
                name="location"
                value={tempProfile.location}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            ) : (
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-700">{profile.location}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Theme Settings Component
const ThemeSettings = () => {
  const [theme, setTheme] = useState('light');
  const [accentColor, setAccentColor] = useState('#EA580C');
  const [fontSize, setFontSize] = useState('medium');
  const [sidebarStyle, setSidebarStyle] = useState('default');

  const colorOptions = [
    { name: 'Orange', value: '#EA580C', bg: 'bg-orange-600' },
    { name: 'Blue', value: '#2563EB', bg: 'bg-blue-600' },
    { name: 'Green', value: '#059669', bg: 'bg-green-600' },
    { name: 'Purple', value: '#7C3AED', bg: 'bg-purple-600' },
    { name: 'Red', value: '#DC2626', bg: 'bg-red-600' }
  ];

  const fontSizeOptions = [
    { label: 'Small', value: 'small', size: '14px' },
    { label: 'Medium', value: 'medium', size: '16px' },
    { label: 'Large', value: 'large', size: '18px' }
  ];

  const sidebarOptions = [
    { label: 'Default', value: 'default', icon: <Users className="w-4 h-4" /> },
    { label: 'Compact', value: 'compact', icon: <Filter className="w-4 h-4" /> },
    { label: 'Minimal', value: 'minimal', icon: <X className="w-4 h-4" /> }
  ];

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    console.log(`Theme changed to: ${newTheme}`);
    alert(`Theme changed to ${newTheme} mode`);
  };

  const handleColorChange = (color) => {
    setAccentColor(color);
    console.log(`Accent color changed to: ${color}`);
  };

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    console.log(`Font size changed to: ${size}`);
  };

  const handleSidebarChange = (style) => {
    setSidebarStyle(style);
    console.log(`Sidebar style changed to: ${style}`);
  };

  const handleReset = () => {
    setTheme('light');
    setAccentColor('#EA580C');
    setFontSize('medium');
    setSidebarStyle('default');
    console.log('Theme settings reset to default');
    alert('Theme settings reset to default');
  };

  const handleSaveTheme = () => {
    console.log('Theme settings saved:', { theme, accentColor, fontSize, sidebarStyle });
    alert('Theme settings saved successfully!');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">App Theme</h3>
          <p className="text-gray-600 mt-1">Customize the appearance of your dashboard</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Reset to Default
          </button>
          <button
            onClick={handleSaveTheme}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            <Save className="w-5 h-5" />
            Save Theme
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Theme Mode */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Theme Mode</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleThemeChange('light')}
              className={`p-6 border-2 rounded-xl transition-all ${
                theme === 'light' 
                  ? 'border-orange-700 bg-orange-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Sun className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-700">Light Mode</div>
                  <p className="text-sm text-gray-600 mt-1">Clean and bright interface</p>
                </div>
                {theme === 'light' && (
                  <div className="ml-auto">
                    <Check className="w-5 h-5 text-orange-700" />
                  </div>
                )}
              </div>
            </button>

            <button
              onClick={() => handleThemeChange('dark')}
              className={`p-6 border-2 rounded-xl transition-all ${
                theme === 'dark' 
                  ? 'border-orange-700 bg-orange-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Moon className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-700">Dark Mode</div>
                  <p className="text-sm text-gray-600 mt-1">Easy on the eyes in low light</p>
                </div>
                {theme === 'dark' && (
                  <div className="ml-auto">
                    <Check className="w-5 h-5 text-orange-700" />
                  </div>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Accent Color</h4>
          <div className="flex flex-wrap gap-3">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                onClick={() => handleColorChange(color.value)}
                className="flex flex-col items-center gap-2"
              >
                <div className={`w-12 h-12 ${color.bg} rounded-full flex items-center justify-center border-2 ${
                  accentColor === color.value ? 'border-gray-800' : 'border-transparent'
                }`}>
                  {accentColor === color.value && (
                    <Check className="w-5 h-5 text-white" />
                  )}
                </div>
                <span className="text-sm text-gray-700">{color.name}</span>
              </button>
            ))}
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-2 border-transparent"></div>
              <span className="text-sm text-gray-700">Custom</span>
            </button>
          </div>
        </div>

        {/* Font Size */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Font Size</h4>
          <div className="flex flex-wrap gap-4">
            {fontSizeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFontSizeChange(option.value)}
                className={`px-6 py-3 rounded-lg border transition-all ${
                  fontSize === option.value
                    ? 'border-orange-700 bg-orange-50 text-orange-700'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
                style={{ fontSize: option.size }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar Style */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Sidebar Style</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sidebarOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSidebarChange(option.value)}
                className={`p-4 rounded-lg border transition-all ${
                  sidebarStyle === option.value
                    ? 'border-orange-700 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    {option.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-gray-700">{option.label}</div>
                    <div className="text-sm text-gray-600">Sidebar style</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Preview</h4>
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                <div>
                  <div className="font-semibold text-gray-700" style={{ color: accentColor }}>
                    Preview Title
                  </div>
                  <div className="text-sm text-gray-600">This is how your theme will look</div>
                </div>
              </div>
              <button className="px-4 py-2 rounded-lg text-white" style={{ backgroundColor: accentColor }}>
                Button
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 rounded border" style={{ borderColor: accentColor }}></div>
                <span className="text-gray-700">Sample list item</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 rounded border" style={{ borderColor: accentColor }}></div>
                <span className="text-gray-700">Another list item</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Notification Settings Component
const NotificationSettings = () => {
  const [notifications, setNotifications] = useState({
    email: {
      projectUpdates: true,
      taskAssignments: true,
      deadlineReminders: true,
      teamMentions: false,
      weeklyReports: true
    },
    push: {
      projectUpdates: true,
      taskAssignments: true,
      deadlineReminders: true,
      teamMentions: true,
      directMessages: true
    },
    inApp: {
      projectUpdates: true,
      taskAssignments: true,
      deadlineReminders: true,
      teamMentions: true,
      comments: true
    },
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '07:00'
    }
  });

  const handleToggle = (category, type) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: !prev[category][type]
      }
    }));
    console.log(`Toggled ${category}.${type}: ${!notifications[category][type]}`);
  };

  const handleQuietHoursToggle = () => {
    setNotifications(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        enabled: !prev.quietHours.enabled
      }
    }));
    console.log(`Quiet hours ${!notifications.quietHours.enabled ? 'enabled' : 'disabled'}`);
  };

  const handleQuietHoursChange = (field, value) => {
    setNotifications(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        [field]: value
      }
    }));
  };

  const handleSaveNotifications = () => {
    console.log('Notification settings saved:', notifications);
    alert('Notification settings saved successfully!');
  };

  const handleTestNotification = () => {
    console.log('Sending test notification');
    alert('Test notification sent! Check your device.');
  };

  const notificationTypes = [
    {
      category: 'email',
      title: 'Email Notifications',
      icon: <MailIcon className="w-5 h-5" />,
      description: 'Receive notifications via email',
      items: [
        { key: 'projectUpdates', label: 'Project updates', description: 'When projects you follow are updated' },
        { key: 'taskAssignments', label: 'Task assignments', description: 'When you are assigned new tasks' },
        { key: 'deadlineReminders', label: 'Deadline reminders', description: '24 hours before task deadlines' },
        { key: 'teamMentions', label: 'Team mentions', description: 'When you are mentioned in comments' },
        { key: 'weeklyReports', label: 'Weekly reports', description: 'Weekly summary of your activity' }
      ]
    },
    {
      category: 'push',
      title: 'Push Notifications',
      icon: <Bell className="w-5 h-5" />,
      description: 'Receive notifications on your devices',
      items: [
        { key: 'projectUpdates', label: 'Project updates', description: 'Important project changes' },
        { key: 'taskAssignments', label: 'Task assignments', description: 'New tasks assigned to you' },
        { key: 'deadlineReminders', label: 'Deadline reminders', description: 'Upcoming deadlines' },
        { key: 'teamMentions', label: 'Team mentions', description: 'When team members mention you' },
        { key: 'directMessages', label: 'Direct messages', description: 'New messages from team members' }
      ]
    },
    {
      category: 'inApp',
      title: 'In-App Notifications',
      icon: <Computer className="w-5 h-5" />,
      description: 'Notifications within the application',
      items: [
        { key: 'projectUpdates', label: 'Project updates', description: 'Updates to your projects' },
        { key: 'taskAssignments', label: 'Task assignments', description: 'New tasks in your queue' },
        { key: 'deadlineReminders', label: 'Deadline reminders', description: 'Task deadline alerts' },
        { key: 'teamMentions', label: 'Team mentions', description: 'Mentions in discussions' },
        { key: 'comments', label: 'Comments', description: 'New comments on your work' }
      ]
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">Notification Settings</h3>
          <p className="text-gray-600 mt-1">Configure how you receive notifications</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleTestNotification}
            className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Test Notification
          </button>
          <button
            onClick={handleSaveNotifications}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            <Save className="w-5 h-5" />
            Save Settings
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {notificationTypes.map((section) => (
          <div key={section.category} className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                {section.icon}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-700">{section.title}</h4>
                <p className="text-gray-600">{section.description}</p>
              </div>
            </div>

            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-700">{item.label}</div>
                    <div className="text-sm text-gray-600 mt-1">{item.description}</div>
                  </div>
                  <button
                    onClick={() => handleToggle(section.category, item.key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notifications[section.category][item.key] ? 'bg-orange-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications[section.category][item.key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Quiet Hours */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-700">Quiet Hours</h4>
              <p className="text-gray-600">Silence notifications during specific hours</p>
            </div>
            <button
              onClick={handleQuietHoursToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.quietHours.enabled ? 'bg-orange-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.quietHours.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {notifications.quietHours.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                <input
                  type="time"
                  value={notifications.quietHours.start}
                  onChange={(e) => handleQuietHoursChange('start', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                <input
                  type="time"
                  value={notifications.quietHours.end}
                  onChange={(e) => handleQuietHoursChange('end', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Notification Channels */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Notification Channels</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <MailIcon className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-700">Email</span>
              </div>
              <p className="text-sm text-gray-600">sarah.johnson@company.com</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Mobile className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-700">Mobile</span>
              </div>
              <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Computer className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-gray-700">Desktop</span>
              </div>
              <p className="text-sm text-gray-600">Browser notifications enabled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Project Categories Component
const ProjectCategories = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Web Development', color: '#EA580C', description: 'Website and web application projects', projectCount: 12 },
    { id: 2, name: 'Mobile Apps', color: '#2563EB', description: 'iOS and Android applications', projectCount: 8 },
    { id: 3, name: 'UI/UX Design', color: '#7C3AED', description: 'User interface and experience design', projectCount: 6 },
    { id: 4, name: 'Marketing', color: '#059669', description: 'Marketing campaigns and initiatives', projectCount: 4 },
    { id: 5, name: 'Internal Tools', color: '#DC2626', description: 'Internal company tools and systems', projectCount: 5 }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', color: '#EA580C', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleAddCategory = () => {
    if (!newCategory.name.trim()) return;
    
    const newCat = {
      id: Date.now(),
      name: newCategory.name,
      color: newCategory.color,
      description: newCategory.description,
      projectCount: 0
    };
    
    setCategories([...categories, newCat]);
    setNewCategory({ name: '', color: '#EA580C', description: '' });
    setIsAdding(false);
    console.log('Category added:', newCat);
    alert('New category added successfully!');
  };

  const handleEdit = (id) => {
    const category = categories.find(c => c.id === id);
    setEditingId(id);
    setEditData({ ...category });
  };

  const handleSaveEdit = (id) => {
    setCategories(categories.map(c => 
      c.id === id ? { ...c, ...editData } : c
    ));
    setEditingId(null);
    console.log('Category updated:', editData);
    alert('Category updated successfully!');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(c => c.id !== id));
      console.log('Category deleted:', id);
      alert('Category deleted successfully!');
    }
  };

  const colorOptions = ['#EA580C', '#2563EB', '#7C3AED', '#059669', '#DC2626', '#CA8A04', '#DB2777'];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">Project Categories</h3>
          <p className="text-gray-600 mt-1">Organize projects into categories for better management</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Category
        </button>
      </div>

      {/* Add Category Form */}
      {isAdding && (
        <div className="mb-6 p-6 border border-dashed border-orange-300 rounded-lg bg-orange-50">
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Add New Category</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category Name</label>
              <input
                type="text"
                value={newCategory.name}
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Enter category name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewCategory({...newCategory, color})}
                    className={`w-8 h-8 rounded-full border-2 ${
                      newCategory.color === color ? 'border-gray-800' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={newCategory.description}
                onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Enter category description"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setIsAdding(false)}
              className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddCategory}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Category
            </button>
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="border border-gray-200 rounded-lg p-6 hover:border-orange-300 transition-colors">
            {editingId === category.id ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-lg font-semibold"
                />
                <input
                  type="text"
                  value={editData.description}
                  onChange={(e) => setEditData({...editData, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <div className="flex gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setEditData({...editData, color})}
                      className={`w-6 h-6 rounded-full border-2 ${
                        editData.color === color ? 'border-gray-800' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSaveEdit(category.id)}
                    className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <h4 className="text-lg font-semibold text-gray-700">{category.name}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(category.id)}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{category.projectCount} projects</span>
                  <button
                    onClick={() => {
                      console.log(`Viewing projects in category: ${category.name}`);
                      alert(`Viewing projects in ${category.name}`);
                    }}
                    className="text-sm text-orange-700 hover:text-orange-800 font-medium"
                  >
                    View Projects →
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Roles & Permissions Component
const RolesPermissions = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Administrator',
      description: 'Full access to all features and settings',
      memberCount: 3,
      permissions: {
        projects: { create: true, edit: true, delete: true },
        tasks: { create: true, assign: true, delete: true },
        team: { add: true, edit: true, remove: true },
        settings: { view: true, edit: true },
        billing: { view: true, edit: true }
      }
    },
    {
      id: 2,
      name: 'Project Manager',
      description: 'Can manage projects and assign tasks',
      memberCount: 8,
      permissions: {
        projects: { create: true, edit: true, delete: false },
        tasks: { create: true, assign: true, delete: false },
        team: { add: false, edit: false, remove: false },
        settings: { view: false, edit: false },
        billing: { view: false, edit: false }
      }
    },
    {
      id: 3,
      name: 'Team Member',
      description: 'Can view and work on assigned tasks',
      memberCount: 42,
      permissions: {
        projects: { create: false, edit: false, delete: false },
        tasks: { create: false, assign: false, delete: false },
        team: { add: false, edit: false, remove: false },
        settings: { view: false, edit: false },
        billing: { view: false, edit: false }
      }
    },
    {
      id: 4,
      name: 'Viewer',
      description: 'Read-only access to projects',
      memberCount: 12,
      permissions: {
        projects: { create: false, edit: false, delete: false },
        tasks: { create: false, assign: false, delete: false },
        team: { add: false, edit: false, remove: false },
        settings: { view: false, edit: false },
        billing: { view: false, edit: false }
      }
    }
  ]);

  const [selectedRole, setSelectedRole] = useState(1);
  const [isAddingRole, setIsAddingRole] = useState(false);
  const [newRole, setNewRole] = useState({ name: '', description: '' });

  const handlePermissionToggle = (roleId, category, permission) => {
    setRoles(roles.map(role => {
      if (role.id === roleId) {
        return {
          ...role,
          permissions: {
            ...role.permissions,
            [category]: {
              ...role.permissions[category],
              [permission]: !role.permissions[category][permission]
            }
          }
        };
      }
      return role;
    }));
    console.log(`Toggled ${category}.${permission} for role ${roleId}`);
  };

  const handleAddRole = () => {
    if (!newRole.name.trim()) return;
    
    const newRoleObj = {
      id: Date.now(),
      name: newRole.name,
      description: newRole.description,
      memberCount: 0,
      permissions: {
        projects: { create: false, edit: false, delete: false },
        tasks: { create: false, assign: false, delete: false },
        team: { add: false, edit: false, remove: false },
        settings: { view: false, edit: false },
        billing: { view: false, edit: false }
      }
    };
    
    setRoles([...roles, newRoleObj]);
    setNewRole({ name: '', description: '' });
    setIsAddingRole(false);
    console.log('Role added:', newRoleObj);
    alert('New role added successfully!');
  };

  const handleDeleteRole = (id) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(role => role.id !== id));
      if (selectedRole === id) setSelectedRole(roles[0]?.id || null);
      console.log('Role deleted:', id);
      alert('Role deleted successfully!');
    }
  };

  const selectedRoleData = roles.find(role => role.id === selectedRole);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">Roles & Permissions</h3>
          <p className="text-gray-600 mt-1">Manage user roles and their access permissions</p>
        </div>
        <button
          onClick={() => setIsAddingRole(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Role
        </button>
      </div>

      {/* Add Role Form */}
      {isAddingRole && (
        <div className="mb-6 p-6 border border-dashed border-orange-300 rounded-lg bg-orange-50">
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Add New Role</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
              <input
                type="text"
                value={newRole.name}
                onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Enter role name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={newRole.description}
                onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="Enter role description"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setIsAddingRole(false)}
              className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddRole}
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Role
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Roles List */}
        <div className="lg:col-span-1">
          <div className="space-y-3">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`w-full p-4 rounded-lg text-left transition-colors ${
                  selectedRole === role.id
                    ? 'bg-orange-50 border border-orange-200'
                    : 'border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-700">{role.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {role.memberCount} users
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteRole(role.id);
                      }}
                      className="p-1 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{role.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Permissions Editor */}
        <div className="lg:col-span-3">
          {selectedRoleData && (
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-700">{selectedRoleData.name} Permissions</h4>
                  <p className="text-gray-600">{selectedRoleData.description}</p>
                </div>
                <button
                  onClick={() => {
                    console.log(`Saving permissions for ${selectedRoleData.name}`);
                    alert('Permissions saved successfully!');
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
                >
                  <Save className="w-5 h-5" />
                  Save Permissions
                </button>
              </div>

              <div className="space-y-6">
                {[
                  {
                    category: 'projects',
                    title: 'Project Management',
                    icon: <Folder className="w-5 h-5" />,
                    permissions: [
                      { key: 'create', label: 'Create Projects' },
                      { key: 'edit', label: 'Edit Projects' },
                      { key: 'delete', label: 'Delete Projects' }
                    ]
                  },
                  {
                    category: 'tasks',
                    title: 'Task Management',
                    icon: <CircleCheck className="w-5 h-5" />,
                    permissions: [
                      { key: 'create', label: 'Create Tasks' },
                      { key: 'assign', label: 'Assign Tasks' },
                      { key: 'delete', label: 'Delete Tasks' }
                    ]
                  },
                  {
                    category: 'team',
                    title: 'Team Management',
                    icon: <Users className="w-5 h-5" />,
                    permissions: [
                      { key: 'add', label: 'Add Team Members' },
                      { key: 'edit', label: 'Edit Team Members' },
                      { key: 'remove', label: 'Remove Team Members' }
                    ]
                  },
                  {
                    category: 'settings',
                    title: 'Settings Access',
                    icon: <SettingsIcon className="w-5 h-5" />,
                    permissions: [
                      { key: 'view', label: 'View Settings' },
                      { key: 'edit', label: 'Edit Settings' }
                    ]
                  },
                  {
                    category: 'billing',
                    title: 'Billing Access',
                    icon: <Key className="w-5 h-5" />,
                    permissions: [
                      { key: 'view', label: 'View Billing' },
                      { key: 'edit', label: 'Edit Billing' }
                    ]
                  }
                ].map((section) => (
                  <div key={section.category} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        {section.icon}
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-700">{section.title}</h5>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {section.permissions.map((permission) => (
                        <div key={permission.key} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                          <span className="text-gray-700">{permission.label}</span>
                          <button
                            onClick={() => handlePermissionToggle(selectedRole, section.category, permission.key)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              selectedRoleData.permissions[section.category][permission.key] 
                                ? 'bg-green-600' 
                                : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                selectedRoleData.permissions[section.category][permission.key] 
                                  ? 'translate-x-6' 
                                  : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Integrations Component
const Integrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 1,
      name: 'Slack',
      description: 'Get notifications and updates in Slack channels',
      icon: <Slack className="w-6 h-6" />,
      color: '#4A154B',
      connected: true,
      lastSync: '2 hours ago'
    },
    {
      id: 2,
      name: 'GitHub',
      description: 'Sync pull requests and code changes',
      icon: <Github className="w-6 h-6" />,
      color: '#181717',
      connected: true,
      lastSync: '30 minutes ago'
    },
    {
      id: 3,
      name: 'Google Drive',
      description: 'Attach files from Google Drive',
      icon: <Globe className="w-6 h-6" />,
      color: '#4285F4',
      connected: false,
      lastSync: null
    },
    {
      id: 4,
      name: 'Jira',
      description: 'Sync tasks and issues with Jira',
      icon: <Wrench className="w-6 h-6" />,
      color: '#0052CC',
      connected: false,
      lastSync: null
    },
    {
      id: 5,
      name: 'Microsoft Teams',
      description: 'Get notifications in Teams',
      icon: <Users className="w-6 h-6" />,
      color: '#6264A7',
      connected: false,
      lastSync: null
    },
    {
      id: 6,
      name: 'Dropbox',
      description: 'Attach files from Dropbox',
      icon: <Cloud className="w-6 h-6" />,
      color: '#0061FF',
      connected: false,
      lastSync: null
    }
  ]);

  const handleConnect = (id) => {
    setIntegrations(integrations.map(integration => 
      integration.id === id 
        ? { ...integration, connected: true, lastSync: 'Just now' }
        : integration
    ));
    console.log(`Connected integration: ${id}`);
    alert('Integration connected successfully!');
  };

  const handleDisconnect = (id) => {
    if (window.confirm('Are you sure you want to disconnect this integration?')) {
      setIntegrations(integrations.map(integration => 
        integration.id === id 
          ? { ...integration, connected: false, lastSync: null }
          : integration
      ));
      console.log(`Disconnected integration: ${id}`);
      alert('Integration disconnected successfully!');
    }
  };

  const handleSync = (id) => {
    const integration = integrations.find(i => i.id === id);
    if (integration.connected) {
      setIntegrations(integrations.map(i => 
        i.id === id ? { ...i, lastSync: 'Just now' } : i
      ));
      console.log(`Syncing integration: ${id}`);
      alert('Integration synced successfully!');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-700">Integrations</h3>
          <p className="text-gray-600 mt-1">Connect with your favorite tools and services</p>
        </div>
        <button
          onClick={() => console.log('Requesting new integration')}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Request Integration
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <div key={integration.id} className="border border-gray-200 rounded-lg p-6 hover:border-orange-300 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: integration.color }}
                >
                  {React.cloneElement(integration.icon, { className: 'w-6 h-6 text-white' })}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700">{integration.name}</h4>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs mt-1 ${
                    integration.connected 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {integration.connected ? 'Connected' : 'Not Connected'}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-6">{integration.description}</p>

            <div className="flex items-center justify-between">
              {integration.lastSync && (
                <div className="text-sm text-gray-500">
                  Last sync: {integration.lastSync}
                </div>
              )}
              
              <div className="flex gap-2">
                {integration.connected ? (
                  <>
                    <button
                      onClick={() => handleSync(integration.id)}
                      className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                    >
                      Sync Now
                    </button>
                    <button
                      onClick={() => handleDisconnect(integration.id)}
                      className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                    >
                      Disconnect
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleConnect(integration.id)}
                    className="px-4 py-2 text-sm bg-orange-700 text-white rounded-lg hover:bg-orange-800"
                  >
                    Connect
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* API Access */}
      <div className="mt-8 border-t border-gray-200 pt-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-700">API Access</h4>
            <p className="text-gray-600">Access your data through our API</p>
          </div>
          <button
            onClick={() => {
              console.log('Generating new API key');
              alert('New API key generated! Keep it secure.');
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
          >
            <Key className="w-5 h-5" />
            Generate API Key
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-medium text-gray-700">Production API Key</div>
              <div className="text-sm text-gray-600">Use this key for production applications</div>
            </div>
            <button
              onClick={() => alert('API key copied to clipboard!')}
              className="text-sm text-orange-700 hover:text-orange-800"
            >
              Copy Key
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm text-gray-700">
            sk_live_•••••••••••••••••••••••••••••••
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Settings Page
const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const sections = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'theme', label: 'App Theme', icon: <Palette className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'categories', label: 'Project Categories', icon: <Folder className="w-5 h-5" /> },
    { id: 'roles', label: 'Roles & Permissions', icon: <Shield className="w-5 h-5" /> },
    { id: 'integrations', label: 'Integrations', icon: <Link2 className="w-5 h-5" /> }
  ];

  const handleLogout = () => {
    console.log('User logged out');
    alert('You have been logged out successfully!');
    setShowLogoutConfirm(false);
  };

  const handleExportData = () => {
    console.log('Exporting user data');
    alert('Your data export has started. You will receive an email when it\'s ready.');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Account deletion requested');
      alert('Account deletion initiated. You will receive a confirmation email.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-700">Settings</h1>
              <p className="text-gray-600 mt-2">Manage your account preferences and system settings</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExportData}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="w-5 h-5" />
                Export Data
              </button>
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4">
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-orange-50 text-orange-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {section.icon}
                    <span className="font-medium">{section.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </button>
                ))}
              </nav>

              {/* Danger Zone */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Danger Zone</h4>
                <button
                  onClick={handleDeleteAccount}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-700 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Account
                </button>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  This action cannot be undone
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeSection === 'profile' && <ProfileSettings />}
            {activeSection === 'theme' && <ThemeSettings />}
            {activeSection === 'notifications' && <NotificationSettings />}
            {activeSection === 'categories' && <ProjectCategories />}
            {activeSection === 'roles' && <RolesPermissions />}
            {activeSection === 'integrations' && <Integrations />}
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <LogOut className="w-6 h-6 text-orange-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Log Out</h3>
                <p className="text-gray-600 text-sm">Are you sure you want to log out?</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              You will need to log in again to access your account. Any unsaved changes will be lost.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2.5 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;