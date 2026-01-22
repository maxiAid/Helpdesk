import React from "react";

const ApprovalCard = ({ title = "Approval", description = "This is an approval card." }) => {
  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <button className="btn btn-success me-2">Approve</button>
        <button className="btn btn-danger">Reject</button>
      </div>
    </div>
  );
};

export default ApprovalCard;
