const TaskCard = () => {
  return (
    <div className="card text-center">
      <div className="card-body">
        <h5 className="text-sea">My Tasks</h5>
        <p>No tasks available</p>
        <button className="btn btn-info text-white">
          + New Task
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
