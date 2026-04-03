import React, { useState, useEffect } from 'react';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState('');
    const [page, setPage] = useState(1);

    useEffect(() => {
        setPage(1);
        fetch(`/api/admin/users?page=${page}&filter=${filter}`, {
            headers: { 'auth': localStorage.getItem('token') }
        })
        .then(res => res.json())
        .then(data => setUsers(data.data || []))
        .catch(err => console.error(err));
    }, [filter, page]);

    return (
        <div className="admin-panel">
            <h1>Admin Panel</h1>
            <input
                type="text"
                placeholder="Filter users..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, i) => (
                        <tr key={i}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="pagination">
                <button onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
                <span>Page {page}</span>
                <button onClick={() => setPage(p => p + 1)}>Next</button>
            </div>
        </div>
    );
};

export default AdminPanel;
