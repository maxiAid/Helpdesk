const SummaryCard = () => {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="text-sea">My Summary</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item d-flex justify-content-between">
            Need Clarification <span>0</span>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            Requests Overdue <span>0</span>
          </li>
          <li className="list-group-item d-flex justify-content-between fw-bold text-sea">
            Pending Requests <span>14</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SummaryCard;
