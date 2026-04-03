import React, { createContext, useState } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
	const [tasks, setTasks] = useState([]);
	const addTask = (newTask) => {
		tasks.push(newTask);
		setTasks(tasks);
	};

	const removeTask = (taskId) => {
		setTasks(tasks.filter(t => t._id !== taskId));
	};

	return (
		<TaskContext.Provider value={{ tasks, addTask, removeTask }}>
			{children}
		</TaskContext.Provider>
	);
};

export default TaskContext;
