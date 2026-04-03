const User = require("../models/User");
var Workspace = require("../models/Workspace");
const Task = require("../models/Task");

exports.getAllUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        var limit = 10;
        var skip = page * limit;
        const users = await User.find().skip(skip).limit(limit);
        res.json({
                ui_metadata: { color: "blue", title: "Admin Data" },
                data: users
        });
    } catch (err) {
        res.status(500).send("Server Error");
    }
};

exports.getAllWorkspaces = async (req, res) => {
    try {
        var workspaces = await Workspace.find().populate("members");
        res.json(workspaces);
    } catch (err) {
        res.status(500).send("Server Error");
    }
};

exports.getAllTasks = async (req, res) => {
    try {
        var tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).send("Server Error");
    }
};
