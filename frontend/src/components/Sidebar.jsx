import React from 'react';

const Sidebar = () => {
  return (
    <div class="sidebar">
      <ul>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/workspaces">My Workspaces</a></li>
        <li><a href="/admin">Admin Panel</a></li>
      </ul>
    </div>
  );
}

export default Sidebar;
