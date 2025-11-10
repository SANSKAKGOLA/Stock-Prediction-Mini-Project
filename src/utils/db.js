const USERS_KEY = 'sp_users_v1';

export const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const createUser = ({ name, email, password }) => {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    throw new Error('User already exists');
  }
  const user = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name,
    email,
    password, // For demo only. Do NOT store plain passwords in production.
    createdAt: new Date().toISOString(),
  };
  const updated = [...users, user];
  saveUsers(updated);
  return user;
};

export const authenticate = ({ email, password }) => {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid credentials');
  return user;
};

export const ensureDemoUser = () => {
  const users = getUsers();
  const email = 'demo@user.com';
  if (!users.find((u) => u.email === email)) {
    const user = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: 'Demo User',
      email,
      password: 'demo123',
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, user]);
    return user;
  }
  return users.find((u)=>u.email===email);
};


