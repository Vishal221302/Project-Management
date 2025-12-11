const mockAuthService = {
  users: [
    {
      id: 1,
      email: 'admin@projectflow.com',
      password: 'admin123',
      name: 'Admin User',
      role: 'Administrator',
      avatar: null,
      isVerified: true,
      lastLogin: new Date().toISOString()
    },
    {
      id: 2,
      email: 'manager@projectflow.com',
      password: 'manager123',
      name: 'Project Manager',
      role: 'Project Manager',
      avatar: null,
      isVerified: true,
      lastLogin: new Date().toISOString()
    },
    {
      id: 3,
      email: 'developer@projectflow.com',
      password: 'developer123',
      name: 'Developer',
      role: 'Developer',
      avatar: null,
      isVerified: true,
      lastLogin: new Date().toISOString()
    }
  ],

  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) return reject(new Error("Invalid email or password"));

        const token = btoa(`${email}:${Date.now()}`);

        const userData = {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          token
        };

        localStorage.setItem('auth_token', token);
        localStorage.setItem('user_data', JSON.stringify(userData));

        resolve(userData);
      }, 1000);
    });
  },

  signup(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exist = this.users.find(u => u.email === data.email);
        if (exist) return reject(new Error("Email already exists"));

        const newUser = {
          id: this.users.length + 1,
          ...data,
          role: "User"
        };

        this.users.push(newUser);
        resolve(newUser);
      }, 1000);
    });
  },

  logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  },

  isAuthenticated() {
    return !!localStorage.getItem("auth_token");
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("user_data"));
  }
};

export default mockAuthService;
