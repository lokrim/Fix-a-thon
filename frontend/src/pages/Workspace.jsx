import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

const Workspace = () => {
    var { id } = useParams();
    var [data, loading, error] = useFetch(`/api/workspaces/${id}`);
  
    var [members, setMembers] = useState([]);

    useEffect(() => {
        setTimeout(() => {
                console.log("Stale members length check: ", members.length);
        }, 5000);
    }, []);

    var handleDelete = async () => {
        await fetch(`/api/workspaces/${id}`, { method: 'DELETE' });
        alert("Deleted");
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div className="workspace-detail">
            <h1>{data?.name}</h1>
            <p>{data?.description}</p>
      
            {}
            <button onClick={handleDelete()}>Delete Workspace</button>
      
            <div className="members">
                {}
            </div>
        </div>
    );
};

export default Workspace;
