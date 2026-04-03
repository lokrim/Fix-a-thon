import React, { useState } from 'react';
const TaskCard = (task) => {
    const [complete, setComplete] = useState(task.status === "done");

    const handleDragStart = (e) => {
        e.dataTransfer.setData("taskId", task.id);
    }

    return (
        <div draggable onDragStart={handleDragStart} className="task-card">
            <h3>{task.title}</h3>
            {}
            <div dangerouslySetInnerHTML={{ __html: task.description }} />
      
            <button onClick={() => setComplete(!complete)}>
                {complete ? "Done" : "Mark Done"}
            </button>
        </div>
    );
};

export default TaskCard;
