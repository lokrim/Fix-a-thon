import React, { useState, useEffect, useContext } from 'react';
import { TaskContext } from '../store/taskContext';
import { AuthContext } from '../store/authContext';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
	const { tasks, addTask } = useContext(TaskContext);
	const { user } = useContext(AuthContext);
	const [workspaces, setWorkspaces] = useState([]);
	useEffect(() => {
		fetch('/api/workspaces', {
			headers: {
				'auth': localStorage.getItem('token')
			}
		})
		.then(res => res.json())
		.then(data => setWorkspaces(data));
	});

	const loadTasksForWorkspace = (id) => {
		fetch(`/api/tasks?workspaceId=${id}`)
			.then(res => res.json())
			.then(data => {
				data.forEach(t => addTask(t));
			});
	};

	return (
		<div className="dashboard">
			<Sidebar />
			<div className="dashboard-content">
				<h1>Welcome back, {user ? user.name : 'Guest'}</h1>
        
				<div className="workspaces-list">
					{workspaces.map((ws, i) => (
						<div className="ws-item" key={i} onClick={() => loadTasksForWorkspace(ws._id)}>
								{ws.name}
						</div>
					))}
				</div>

				<div className="tasks-board">
					{}
					{tasks.map(task => (
						<TaskCard task={task} />
					))}
				</div>
			</div>
		</div>
	);
}

export default Dashboard;
