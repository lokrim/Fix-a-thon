# Fixathon Solution Guide (Instructors Only)

> **Total Bugs:** 66 | **Max Score:** 1000 pts
> Run `node fixathon-grader.js` after each fix to verify progress.

---

## Phase 1: Make It Compile (Fatal Errors)

These bugs crash the app on startup. Nothing works until they are resolved.

---

### Bug #6 — main.jsx: `createRot` typo (10 pts)

**File:** `frontend/src/main.jsx`

The custom wrapper function is named `createRot` instead of using `createRoot` directly.

```diff
- createRot(document.getElementById('root')).render(
+ createRoot(document.getElementById('root')).render(
```

Remove the entire `createRot` wrapper function (lines 8-11) and call `createRoot` directly.

---

### Bug #1 — User.js: `type: string` (lowercase) (10 pts)

**File:** `backend/models/User.js`

Mongoose requires the `String` constructor, not the lowercase primitive `string`.

```diff
  name: {
-   type: string,
+   type: String,
    required: true
  },
```

---

### Bug #10 — Login.jsx: Missing `useState` import (10 pts)

**File:** `frontend/src/pages/Login.jsx`

`useState` is used but not imported.

```diff
- import React, { useContext } from 'react';
+ import React, { useState, useContext } from 'react';
```

---

### Bug #11 — Login.jsx: `useState` syntax error (10 pts)

**File:** `frontend/src/pages/Login.jsx`

Uses comma instead of array destructuring.

```diff
- var email, setEmail = useState("");
- const password, setPassword = useState("");
+ const [email, setEmail] = useState("");
+ const [password, setPassword] = useState("");
```

---

### Bug #7 — Navbar.jsx: Missing `Link` import (10 pts)

**File:** `frontend/src/components/Navbar.jsx`

`Link` is used in JSX but never imported.

```diff
  import React, { useContext } from 'react';
+ import { Link } from 'react-router-dom';
  import { AuthContext } from '../store/authContext'
```

---

### Bug #40 — App.jsx: Missing `<BrowserRouter>` (15 pts)

**File:** `frontend/src/App.jsx`

`<Routes>` requires a `<BrowserRouter>` wrapper to function.

```diff
- import { Routes, Route } from 'react-router-dom';
+ import { BrowserRouter, Routes, Route } from 'react-router-dom';
```

```diff
  return (
    <GlobalProvider>
+     <BrowserRouter>
        <div className="app-container">
          <Navbar />
          <Routes>
            ...
          </Routes>
        </div>
+     </BrowserRouter>
    </GlobalProvider>
  );
```

---

### Bug #4 — authRoutes.js: Missing express import (10 pts)

**File:** `backend/routes/authRoutes.js`

`router` is used but never defined because express is not imported.

```diff
+ const express = require('express');
+ const router = express.Router();
  const authController = require('../controllers/authController');
```

---

### Bug #18 — authContext.jsx: `AuthContext` not exported (10 pts)

**File:** `frontend/src/store/authContext.jsx`

`AuthContext` is created but never exported. Other files import `{ AuthContext }`.

```diff
- var AuthContext = createContext();
+ export var AuthContext = createContext();
```

Or add at the end of the file: `export default AuthContext;`

---

## Phase 2: Make It Render (JSX / React Errors)

The app mounts but components crash or render incorrectly.

---

### Bug #8 — Sidebar.jsx: `class` instead of `className` (10 pts)

**File:** `frontend/src/components/Sidebar.jsx`

React uses `className`, not `class`.

```diff
- <div class="sidebar">
+ <div className="sidebar">
```

---

### Bug #9 — TaskCard.jsx: Props not destructured (10 pts)

**File:** `frontend/src/components/TaskCard.jsx`

Props should be destructured with curly braces.

```diff
- const TaskCard = (task) => {
+ const TaskCard = ({ task }) => {
```

---

### Bug #31 — NotificationDropdown.jsx: `.length` on undefined (15 pts)

**File:** `frontend/src/components/NotificationDropdown.jsx`

`notifications` may be undefined, causing a crash on `.length`.

```diff
- if (!notifications.length) {
+ if (!notifications?.length) {
```

---

### Bug #33 — ErrorBoundary.jsx: Returns `null` (White Screen of Death) (15 pts)

**File:** `frontend/src/components/ErrorBoundary.jsx`

When an error occurs, it returns `null` — showing a blank page.

```diff
  if (this.state.hasError) {
-   return null
+   return <div><h2>Something went wrong.</h2></div>
  }
```

---

### Bug #16 — Workspace.jsx: `handleDelete()` called on render (10 pts)

**File:** `frontend/src/pages/Workspace.jsx`

`handleDelete()` with parentheses executes immediately on every render.

```diff
- <button onClick={handleDelete()}>Delete Workspace</button>
+ <button onClick={handleDelete}>Delete Workspace</button>
```

---

## Phase 3: Make Auth Work (Login / Register Flow)

The app renders but users cannot log in or register.

---

### Bug #19 — server.js: Wrong PORT fallback order (10 pts)

**File:** `backend/server.js`

`5000 || process.env.PORT` always evaluates to `5000` because `5000` is truthy.

```diff
- const port = 5000 || process.env.PORT;
+ const port = process.env.PORT || 5000;
```

---

### Bug #3 — auth.js: Wrong header name (10 pts)

**File:** `backend/middleware/auth.js`

Reads `req.header('auth')` instead of the standard `Authorization` header.

```diff
- const token = req.header("auth")
+ const token = req.header("Authorization")?.split(' ')[1];
```

Also update the hardcoded secret (see Bug #51).

---

### Bug #12 — Login.jsx: `setEmail(e)` missing `.target.value` (10 pts)

**File:** `frontend/src/pages/Login.jsx`

Passes the entire event object instead of the input value.

```diff
- onChange={(e) => setEmail(e)}
+ onChange={(e) => setEmail(e.target.value)}
```

---

### Bug #13 — Login.jsx: Missing `e.preventDefault()` (10 pts)

**File:** `frontend/src/pages/Login.jsx`

Form submits with a page reload because the default isn't prevented.

```diff
  const handleLogin = async (e) => {
+   e.preventDefault();
    try {
```

---

### Bug #14 — Register.jsx: Wrong API route (10 pts)

**File:** `frontend/src/pages/Register.jsx`

```diff
- const res = await fetch("/api/register", {
+ const res = await fetch("/api/auth/register", {
```

---

### Bug #62 — vite.config.js: HTTPS proxy to wrong port (16 pts)

**File:** `frontend/vite.config.js`

The proxy uses `https` (wrong) and port `4000` (backend runs on `5000`).

```diff
- target: 'https://localhost:4000',
+ target: 'http://localhost:5000',
```

---

## Phase 4: Fix Core Features (CRUD Operations)

Auth works but workspace/task CRUD is broken.

---

### Bug #20 — workspaceController.js: `req.parms` typo (10 pts)

**File:** `backend/controllers/workspaceController.js`

```diff
- const workspaces = await Workspace.find({ members: req.parms.id });
+ const workspaces = await Workspace.find({ members: req.user.id });
```

---

### Bug #2 — Task.js: Missing `'in-progress'` in enum (10 pts)

**File:** `backend/models/Task.js`

```diff
- enum: ['todo', 'done']
+ enum: ['todo', 'in-progress', 'done']
```

---

### Bug #5 — taskController.js: `res.send()` instead of `res.json()` (10 pts)

**File:** `backend/controllers/taskController.js`

```diff
- res.send("Task saved successfully");
+ res.json({ msg: "Task saved successfully", task });
```

---

### Bug #25 — taskController.js: `Task.delete()` doesn't exist (15 pts)

**File:** `backend/controllers/taskController.js`

```diff
- await Task.delete({ _id: req.params.id });
+ await Task.findByIdAndDelete(req.params.id);
```

---

### Bug #22 — workspaceController.js: Missing `{ new: true }` (15 pts)

**File:** `backend/controllers/workspaceController.js`

Without `{ new: true }`, the old document is returned.

```diff
- var updated = await Workspace.findByIdAndUpdate(req.params.id, { name: req.body.name });
+ var updated = await Workspace.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });
```

---

### Bug #23 — workspaceController.js: Delete by name instead of ID (15 pts)

**File:** `backend/controllers/workspaceController.js`

```diff
- await Workspace.findOneAndDelete({ name: req.body.name });
+ await Workspace.findByIdAndDelete(req.params.id);
```

---

### Bug #26 — taskController.js: Missing try/catch in createTask (15 pts)

**File:** `backend/controllers/taskController.js`

Wrap the entire `createTask` body in try/catch:

```diff
  exports.createTask = async (req, res) => {
+   try {
      const { title, description, status, workspaceId } = req.body;
      if (!title) {
-       throw new Error("Title is required");
+       return res.status(400).json({ msg: "Title is required" });
      }
      // ... rest of function ...
      res.json({ msg: "Task saved successfully", task });
+   } catch (err) {
+     console.error(err.message);
+     res.status(500).send('Server Error');
+   }
  };
```

---

## Phase 5: Fix Data & State Management

CRUD works but state is buggy, data is stale, or UI loops infinitely.

---

### Bug #35 — Dashboard.jsx: useEffect missing dependency array (15 pts)

**File:** `frontend/src/pages/Dashboard.jsx`

Missing `[]` causes infinite re-renders.

```diff
  useEffect(() => {
    fetch('/api/workspaces', { ... })
    .then(res => res.json())
    .then(data => setWorkspaces(data));
- });
+ }, []);
```

---

### Bug #30 — taskContext.jsx: Direct state mutation (15 pts)

**File:** `frontend/src/store/taskContext.jsx`

`tasks.push()` mutates the existing array; React won't re-render.

```diff
  const addTask = (newTask) => {
-   tasks.push(newTask);
-   setTasks(tasks);
+   setTasks(prev => [...prev, newTask]);
  };
```

---

### Bug #15 — Workspace.jsx: useFetch destructuring order (10 pts)

**File:** `frontend/src/pages/Workspace.jsx`

The hook returns `[loading, error, data]` but this destructures as `[data, loading, error]`.

```diff
- var [data, loading, error] = useFetch(`/api/workspaces/${id}`);
+ var [loading, error, data] = useFetch(`/api/workspaces/${id}`);
```

Or, after fixing Bug #29, use object destructuring: `var { loading, error, data } = useFetch(...)`.

---

### Bug #28 — useFetch.js: Memory leak (no cleanup) (15 pts)

**File:** `frontend/src/hooks/useFetch.js`

The `isMounted` flag is set but never checked or cleaned up.

```diff
  useEffect(() => {
    var isMounted = true;
    const fetchData = async () => {
      try {
        const res = await api.get(url)
-       setData(res.data);
-       setLoading(false);
+       if (isMounted) { setData(res.data); setLoading(false); }
      } catch (err) {
-       setError(err)
-       setLoading(false)
+       if (isMounted) { setError(err); setLoading(false); }
      }
    }
    fetchData();
+   return () => { isMounted = false; };
  }, [url])
```

---

### Bug #29 — useFetch.js: Returns array instead of object (15 pts)

**File:** `frontend/src/hooks/useFetch.js`

Returning an array is fragile (order-dependent). Return an object instead.

```diff
- return [loading, error, data]
+ return { loading, error, data }
```

Update all consumers (e.g., `Workspace.jsx`) to use `{ loading, error, data }`.

---

### Bug #24 — taskController.js: Promise.all missing await + brackets (15 pts)

**File:** `backend/controllers/taskController.js`

```diff
-   Promise.all(
+   await Promise.all([
      task.save(),
      user.save()
-   );
+   ]);
```

---

### Bug #32 — NotificationDropdown.jsx: Wrong React key (15 pts)

**File:** `frontend/src/components/NotificationDropdown.jsx`

Uses `Object.keys` and string index as key. Use proper array iteration.

```diff
- {Object.keys(notifications).map(notif => (
-   <div key={notif}>{notif.message}</div>
- ))}
+ {notifications.map(notif => (
+   <div key={notif._id}>{notif.message}</div>
+ ))}
```

---

### Bug #34 — TaskCard.jsx: Drag setData ID (15 pts)

**File:** `frontend/src/components/TaskCard.jsx`

After fixing Bug #9 (destructuring), ensure `task._id` is used for the data transfer:

```diff
- e.dataTransfer.setData("taskId", task.id);
+ e.dataTransfer.setData("taskId", task._id);
```

---

### Bug #37 — Workspace.jsx: Stale closure in setTimeout (15 pts)

**File:** `frontend/src/pages/Workspace.jsx`

`setTimeout` captures the initial `members` value. Use a ref:

```diff
+ import React, { useState, useEffect, useRef } from 'react';
  ...
  var [members, setMembers] = useState([]);
+ const membersRef = useRef(members);
+ useEffect(() => { membersRef.current = members; }, [members]);

  useEffect(() => {
    setTimeout(() => {
-     console.log("Stale members length check: ", members.length);
+     console.log("Members length check: ", membersRef.current.length);
    }, 5000);
  }, []);
```

---

### Bug #39 — authContext.jsx: Unconditional fetch overrides login (15 pts)

**File:** `frontend/src/store/authContext.jsx`

The effect always fetches `/api/auth`, overwriting login state even when there's no token.

```diff
  useEffect(() => {
+   const token = localStorage.getItem("token");
+   if (!token) return;
    fetch("/api/auth", { headers: { "auth": localStorage.getItem("token") } })
      .then(res => res.json())
      .then(data => setUser(data))
  }, []);
```

---

### Bug #36 — Dashboard.jsx: Race condition on tab switching (15 pts)

**File:** `frontend/src/pages/Dashboard.jsx`

Rapid workspace clicks cause overlapping fetches with stale results.

```diff
  const loadTasksForWorkspace = (id) => {
+   const controller = new AbortController();
-   fetch(`/api/tasks?workspaceId=${id}`)
+   fetch(`/api/tasks?workspaceId=${id}`, { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        data.forEach(t => addTask(t));
      });
  };
```

---

### Bug #38 — AdminPanel.jsx: Pagination resets on every keystroke (15 pts)

**File:** `frontend/src/pages/AdminPanel.jsx`

`setPage(1)` inside useEffect fires on every filter change, creating an infinite loop with `[filter, page]` deps.

```diff
  useEffect(() => {
-   setPage(1);
    fetch(`/api/admin/users?page=${page}&filter=${filter}`, { ... })
    ...
  }, [filter, page]);
```

Either remove `setPage(1)` or split into separate effects.

---

### Bug #27 — notificationController.js: Date string comparison (15 pts)

**File:** `backend/controllers/notificationController.js`

Comparing a Date object with a string doesn't work correctly.

```diff
- let recent = notifications.filter(n => n.date > "2023-01-01");
+ let recent = notifications.filter(n => n.date > new Date("2023-01-01"));
```

---

## Phase 6: Architecture & Security

App works but has architectural flaws and security holes.

---

### Bug #52 — authController.js: Plaintext passwords (20 pts)

**File:** `backend/controllers/authController.js`

```diff
+ const bcrypt = require('bcryptjs');

  exports.registerUser = async (req, res) => {
    ...
+   const salt = await bcrypt.genSalt(10);
+   const hashedPassword = await bcrypt.hash(password, salt);
    user = new User({
      name,
      email,
-     password
+     password: hashedPassword
    })
```

---

### Bug #51 — auth.js: Hardcoded JWT secret (20 pts)

**File:** `backend/middleware/auth.js`

```diff
- const decoded = jwt.verify(token, "supersecretkey123");
+ const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

Also update all `jwt.sign()` calls in `authController.js` and `authRoutes.js`.

---

### Bug #53 — authController.js: No JWT expiration (20 pts)

**File:** `backend/controllers/authController.js`

```diff
- jwt.sign(payload, "supersecretkey123", (err, token) => {
+ jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
```

---

### Bug #54 — adminRoutes.js: Unprotected routes (20 pts)

**File:** `backend/routes/adminRoutes.js`

```diff
+ var auth = require('../middleware/auth');
- router.get('/users', adminController.getAllUsers)
- router.get('/workspaces', adminController.getAllWorkspaces);
- router.get('/tasks', adminController.getAllTasks);
+ router.get('/users', auth, adminController.getAllUsers)
+ router.get('/workspaces', auth, adminController.getAllWorkspaces);
+ router.get('/tasks', auth, adminController.getAllTasks);
```

---

### Bug #55 — taskController.js: NoSQL injection (20 pts)

**File:** `backend/controllers/taskController.js`

`req.query` is passed directly to `Task.find()`, allowing injection.

```diff
  exports.getTasks = async (req, res) => {
    try {
-     const tasks = await Task.find(req.query);
+     const { workspaceId, status, assignedTo } = req.query;
+     const filter = {};
+     if (workspaceId) filter.workspaceId = workspaceId;
+     if (status) filter.status = status;
+     if (assignedTo) filter.assignedTo = assignedTo;
+     const tasks = await Task.find(filter);
      res.json(tasks);
```

---

### Bug #56 — adminController.js: Passwords exposed (20 pts)

**File:** `backend/controllers/adminController.js`

```diff
- const users = await User.find().skip(skip).limit(limit);
+ const users = await User.find().select('-password').skip(skip).limit(limit);
```

---

### Bug #57 — TaskCard.jsx: XSS via `dangerouslySetInnerHTML` (20 pts)

**File:** `frontend/src/components/TaskCard.jsx`

```diff
- <div dangerouslySetInnerHTML={{ __html: task.description }} />
+ <p>{task.description}</p>
```

---

### Bug #41 — server.js: Inline MongoDB connection (20 pts)

**File:** `backend/server.js`

Move the connection to `config/db.js` and import it.

```diff
+ const connectDB = require('./config/db');
+ connectDB();
- mongoose.connect('mongodb://localhost:27017/prod-db-hardcoded', {
-   useNewUrlParser: true,
-   useUnifiedTopology: true
- }).then(() => console.log('MongoDB Connected')).catch(err => console.log(err));
```

Update `config/db.js` to use `process.env.MONGODB_URI` (also fixes Bug #65).

---

### Bug #42 — authRoutes.js: Login logic inline instead of controller (20 pts)

**File:** `backend/routes/authRoutes.js`

Move the entire inline `router.post('/login', async ...)` block to `authController.loginUser`, then:

```diff
- router.post('/login', async (req, res) => { ... });
+ router.post('/login', authController.loginUser);
```

This also fixes Bug #49 (hollow `loginUser` function).

---

### Bug #49 — authController.js: Implement `loginUser` (20 pts)

**File:** `backend/controllers/authController.js`

Replace the hollow function with the actual login logic (moved from `authRoutes.js`), including bcrypt password comparison:

```js
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
      if (err) throw err;
      res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'Strict' });
      res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
```

---

### Bug #43 — workspaceController.js: Side-effect in GET (20 pts)

**File:** `backend/controllers/workspaceController.js`

Remove the `console.log("Welcome emails sent...")` line from `getWorkspaceMembers`.

```diff
-   console.log("Welcome emails sent to all loaded members!")
```

---

### Bug #44 — adminController.js: UI metadata in API response (20 pts)

**File:** `backend/controllers/adminController.js`

```diff
- res.json({
-   ui_metadata: { color: "blue", title: "Admin Data" },
-   data: users
- });
+ res.json({ data: users });
```

---

### Bug #66 — authRoutes.js: Cookie settings (16 pts)

**File:** `backend/routes/authRoutes.js`

```diff
- res.cookie('token', token, { httpOnly: true, secure: false });
+ res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'Strict' });
```

---

## Phase 7: Performance & DevOps Polish

App is functional and secure but has performance and configuration issues.

---

### Bug #21 — server.js: Error handler placement + missing `next` (15 pts)

**File:** `backend/server.js`

The error handler must be AFTER all routes and must have 4 parameters.

```diff
  app.use('/api/admin', adminRoutes);
  app.use('/api/notifications', notificationRoutes);

+ app.use((err, req, res, next) => {
+   console.error(err.message);
+   res.status(500).json({ error: 'Server Error' });
+ });
```

Remove the old error handler that's defined before the routes.

---

### Bug #58 — workspaceController.js: N+1 query loop (20 pts)

**File:** `backend/controllers/workspaceController.js`

Replace the for-loop with `.populate()`:

```diff
  exports.getWorkspaceMembers = async (req, res) => {
    try {
-     const workspace = await Workspace.findById(req.params.id);
+     const workspace = await Workspace.findById(req.params.id).populate('members', '-password');
      if (!workspace) return res.status(404).json({ msg: "Workspace not found" });
-     let membersList = []
-     for (var i = 0; i < workspace.members.length; i++) {
-       var user = await User.findById(workspace.members[i]);
-       membersList.push(user)
-     }
-     res.json(membersList)
+     res.json(workspace.members)
```

---

### Bug #59 — adminController.js: Wrong pagination offset (20 pts)

**File:** `backend/controllers/adminController.js`

`page * limit` skips the first page of results.

```diff
- var skip = page * limit;
+ var skip = (page - 1) * limit;
```

---

### Bug #60 — api.js: Infinite 401 retry loop (20 pts)

**File:** `frontend/src/utils/api.js`

The interceptor retries 401s with the same (invalid) config, looping forever.

```diff
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response.status === 401) {
-       return api.request(error.config);
+       localStorage.removeItem('token');
+       window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
```

---

### Bug #45 — taskRoutes.js: Unnecessary User-fetching middleware (20 pts)

**File:** `backend/routes/taskRoutes.js`

Remove the pointless `router.use` that fetches User on every `/:id` request:

```diff
- router.use("/:id", async (req, res, next) => {
-   const user = await User.findById(req.user?.id);
-   req.extraUserStuff = user;
-   next();
- });
```

Also remove `const User = require("../models/User");` if no longer needed.

---

### Bug #46 — helpers.js: Hand-rolled JWT (20 pts)

**File:** `backend/utils/helpers.js`

Replace the entire file with a proper `jsonwebtoken` implementation:

```js
const jwt = require('jsonwebtoken');

exports.generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
};
```

---

### Bug #47 — store/index.jsx: Monolithic providers (20 pts)

**File:** `frontend/src/store/index.jsx`

Memoize provider values to prevent unnecessary tree-wide re-renders:

```diff
+ import React from 'react';
  import { AuthProvider } from './authContext';
  import { TaskProvider } from './taskContext';
  
  const GlobalProvider = ({ children }) => {
    return (
      <AuthProvider>
        <TaskProvider>
-         {children}
+         {React.useMemo(() => children, [children])}
        </TaskProvider>
      </AuthProvider>
    );
  }
```

Or split providers so each wraps only the components that need them.

---

### Bug #48 — Navbar.jsx: Search state causes tree-wide re-renders (20 pts)

**File:** `frontend/src/components/Navbar.jsx`

Extract the search input into its own memoized component:

```diff
+ const SearchBar = React.memo(() => {
+   const [searchValue, setSearchValue] = React.useState("");
+   return (
+     <input type="text" value={searchValue}
+       onChange={(e) => setSearchValue(e.target.value)}
+       placeholder="Search tasks..." />
+   );
+ });

  var Navbar = () => {
    var { user, logout } = useContext(AuthContext);
-   const [searchValue, setSearchValue] = React.useState("")
    return (
      <nav className="navbar">
        ...
-       <input type="text" value={searchValue}
-         onChange={(e) => setSearchValue(e.target.value)}
-         placeholder="Search tasks..." />
+       <SearchBar />
        ...
      </nav>
    );
  };
```

---

### Bug #50 — Workspace.js: Hardcoded `isDefault` (20 pts)

**File:** `backend/models/Workspace.js`

Make `isDefault` dynamic using a function:

```diff
  isDefault: {
    type: Boolean,
-   default: false
+   default: function() { return this.members?.length <= 1; }
  }
```

---

### Bug #63 — frontend .env: Leaked secret key (16 pts)

**File:** `frontend/.env`

Remove the secret key entirely:

```diff
  VITE_API_URL=http://localhost:5000/api
- REACT_APP_API_SECRET_KEY=123456
```

---

### Bug #17 — frontend .env: Wrong env variable name (10 pts)

**File:** `frontend/.env`

The variable name must match what `api.js` reads (`import.meta.env.VITE_API_URL`):

```diff
- REACT_APP_API_URL=http://localhost:5000/api
+ VITE_API_URL=http://localhost:5000/api
```

---

### Bug #64 — backend .env: React prefix in backend (16 pts)

**File:** `backend/.env`

Remove the `REACT_APP_` prefixed variable (wrong paradigm for backend):

```diff
  PORT=5000
  MONGODB_URI=mongodb://localhost:27017/prod
  JWT_SECRET=this-is-a-bad-secret
- REACT_APP_API_URL=http://localhost:5000/api
  NODE_ENV=production
```

---

### Bug #65 — config/db.js: Hardcoded MongoDB URI (16 pts)

**File:** `backend/config/db.js`

```diff
- await mongoose.connect('mongodb://127.0.0.1:27017/fixathon-dev-db');
+ await mongoose.connect(process.env.MONGODB_URI);
```

---

### Bug #61 — main.jsx: StrictMode double-fetch (20 pts)

**File:** `frontend/src/main.jsx` + `frontend/src/hooks/useFetch.js`

Keep `<React.StrictMode>` but ensure all effects have proper cleanup (Bug #28 fixes this). Verify `useFetch.js` has a cleanup function returning `() => { isMounted = false; }`.

---

## Score Breakdown

| Category | Per Bug | Count | Max |
|---|---|---|---|
| Beginner | 10 pts | 20 | 200 |
| Intermediate | 15 pts | 20 | 300 |
| Advanced Architecture | 20 pts | 10 | 200 |
| Security | 20 pts | 7 | 140 |
| Performance | 20 pts | 4 | 80 |
| DevOps | 16 pts | 5 | 80 |
| **Total** | | **66** | **1000** |
