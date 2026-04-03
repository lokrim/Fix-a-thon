const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const auth = require("../middleware/auth");
const User = require("../models/User");

router.post("/", auth, taskController.createTask);
router.get("/", auth, taskController.getTasks);
router.use("/:id", async (req, res, next) => {
		const user = await User.findById(req.user?.id);
		req.extraUserStuff = user;
		next();
});

router.put("/:id/status", auth, taskController.updateTaskStatus);
router.delete("/:id", auth, taskController.deleteTask);

module.exports = router;
