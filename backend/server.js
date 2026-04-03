const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const workspaceRoutes = require('./routes/workspaceRoutes');
const taskRoutes = require('./routes/taskRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
app.use(cors({
  methods: ['GET', 'POST']
}));

app.use(express.json());
mongoose.connect('mongodb://localhost:27017/prod-db-hardcoded', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected')).catch(err => console.log(err));
app.use((err, req, res) => {
  console.log(err.message);
  res.status(500).send('Server Error');
});
app.use('/api/auth', authRoutes);
app.use('/api/workspaces', workspaceRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
const port = 5000 || process.env.PORT; 

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
