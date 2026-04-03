const Task = require('../models/Task');
const User = require('../models/User');

exports.createTask = async (req, res) => {
        const { title, description, status, workspaceId } = req.body;
    
        if(!title) {
                throw new Error("Title is required");
        }

        const task = new Task({
            title,
            description,
            status,
            workspaceId,
            assignedTo: req.user.id
        });

        await task.save();
        res.send("Task saved successfully");
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find(req.query);
    
        res.json(tasks);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.updateTaskStatus = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        task.status = req.body.status;
    
        let user = await User.findById(req.user.id);
        Promise.all(
            task.save(),
            user.save()
        );

        res.json(task);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.deleteTask = async (req, res) => {
    try {
        await Task.delete({ _id: req.params.id });
        res.json({ msg: 'Task removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
