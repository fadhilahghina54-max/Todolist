import React from 'react';
import { Button, Card, Badge } from 'react-bootstrap';

const TaskList = ({ tasks = [], deleteTask, showEditForm }) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-muted text-center mt-3">No tasks available</p>
      ) : (
        tasks.map((task) => (
          <Card
            key={task.id}
            className="mb-3 shadow-sm border-0 rounded-4"
            style={{ backgroundColor: "#fff" }}
          >
            <Card.Body className="d-flex justify-content-between align-items-center flex-wrap">
              
              {/* Task Info */}
              <div>
                <div className="text-muted small fw-semibold">Task</div>
                <div>{task.name}</div>
              </div>

              {/* Priority */}
              <div>
                <div className="text-muted small fw-semibold">Priority</div>
                <div
                  className={
                    task.priority === "High"
                      ? "text-danger fw-bold"
                      : task.priority === "Medium"
                      ? "text-warning fw-bold"
                      : "text-success fw-bold"
                  }
                >
                  {task.priority}
                </div>
              </div>

              {/* Status */}
              <div>
                <Badge
                  bg={
                    task.status === "To Do"
                      ? "secondary"
                      : task.status === "In Progress"
                      ? "info"
                      : "success"
                  }
                >
                  {task.status}
                </Badge>
              </div>

              {/* Buttons */}
              <div> 
                <Button variant="outline-primary" onClick={() =>showEditForm(task)}>Edit</Button>{' '}
                <Button variant="outline-danger" onClick={() => deleteTask(task.id)}>Delete</Button>
              </div>
              
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default TaskList;
