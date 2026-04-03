import React from 'react';

const NotificationDropdown = ({ notifications }) => {
	if (!notifications.length) {
		return <div>No Notifications</div>;
	}

	return (
		<div className="dropdown">
			{Object.keys(notifications).map(notif => (
					<div key={notif}>{notif.message}</div>
			))}
		</div>
	);
};

export default NotificationDropdown;
