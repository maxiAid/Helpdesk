import { useState } from "react";

const StatRow = ({ label, count, active }) => (
  <div className={`d-flex justify-content-between py-2 px-2 small ${active ? "bg-light" : ""}`}>
    <span className="text-muted">{label}</span>
    <span className="fw-semibold">{count}</span>
  </div>
);

const Panel = ({ title, rightAction, iconClass, children }) => (
  <div className="card shadow-sm h-100 dash-panel">
    <div className="card-header bg-white d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-2">
        {iconClass ? <i className={`bi ${iconClass} text-primary`}></i> : null}
        <span className="fw-semibold">{title}</span>
      </div>
      {rightAction}
    </div>
    <div className="card-body p-0">{children}</div>
  </div>
);

const EmptyState = ({ icon, title, subtitle, buttonText }) => (
  <div className="p-4 text-center">
    <i className={`bi ${icon} empty-ico`}></i>
    <div className="fw-semibold mt-2">{title}</div>
    <div className="text-muted small mt-1">{subtitle}</div>
    {buttonText ? (
      <button className="btn btn-sm btn-outline-secondary mt-3">{buttonText}</button>
    ) : null}
  </div>
);

const Home= () => {
  const [tab, setTab] = useState("myview");

  return (
<div className="container-fluid mt-2">
      {/* License violation banner */}
      {/* <div className="alert alert-warning d-flex align-items-center gap-3 license-bar" role="alert">
        <i className="bi bi-exclamation-triangle-fill fs-4"></i>
        <div className="small">
          <div className="fw-bold text-uppercase">License Violation</div>
          <div>
            You have created <b>82 technician logins</b>, but your license can support only{" "}
            <b>1 technician login</b>. Please remove unwanted technician logins and restart the
            application, or upgrade your license.
          </div>
        </div>
      </div> */}

      {/* Tabs row like "My View | Scheduler" */}
      <div className="d-flex align-items-center gap-3 px-1 mb-2">
        <button
          className={`btn btn-sm ${tab === "myview" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setTab("myview")}
        >
          <i className="bi bi-eye me-1"></i> My View
        </button>
        <button
          className={`btn btn-sm ${tab === "scheduler" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setTab("scheduler")}
        >
          <i className="bi bi-calendar3 me-1"></i> Scheduler
        </button>
      </div>

      {/* Main grid: Summary | Tasks | Approvals */}
      <div className="row g-2">
        <div className="col-12 col-lg-3">
          <Panel title="My Summary">
            <div className="p-2">
              <StatRow label="Need Clarification" count={0} />
              <StatRow label="Requests Overdue" count={0} />
              <StatRow label="Requests Due Today" count={0} />
              <StatRow label="Pending Requests" count={0} active />
            </div>
          </Panel>
        </div>

        <div className="col-12 col-lg-6">
          <Panel
            title="My Tasks (0)"
            rightAction={<button className="btn btn-sm btn-outline-secondary">Show All</button>}
          >
            <EmptyState
              icon="bi-clipboard2-check"
              title="There are no tasks in this view"
              subtitle=""
              buttonText="+ New Task"
            />
          </Panel>
        </div>

        <div className="col-12 col-lg-3">
          <Panel
            title="All My Pending Approvals (0)"
            rightAction={<button className="btn btn-sm btn-outline-secondary">Show All</button>}
            iconClass="bi-check2-circle"
          >
            <EmptyState
              icon="bi-check2-circle"
              title="No pending approval"
              subtitle=""
              buttonText={null}
            />
          </Panel>
        </div>
      </div>

      {/* Bottom grid: Announcements | Reminders */}
      <div className="row g-2 mt-1">
        <div className="col-12 col-lg-9">
          <Panel
            title="Announcements"
            rightAction={
              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-outline-secondary">
                  <i className="bi bi-plus-circle me-1"></i> Add New
                </button>
                <button className="btn btn-sm btn-outline-secondary">Show All</button>
              </div>
            }
            iconClass="bi-megaphone"
          >
            <div className="p-3">
              <div className="fw-semibold small">Onboarding of Hyperion</div>
              <div className="text-muted small mt-1">
                Dear All, This is to inform you that Hyperion Work stream will go live with some
                selected pilot institutions...
              </div>
              <div className="text-muted small mt-2 d-flex gap-3 flex-wrap">
                <span><i className="bi bi-calendar3 me-1"></i> 23/11/2021 10:25</span>
                <span><i className="bi bi-globe2 me-1"></i> Public</span>
                <span><i className="bi bi-flag me-1"></i> Priority: High</span>
                <span><i className="bi bi-tag me-1"></i> New Service Launched</span>
              </div>
            </div>
          </Panel>
        </div>

        <div className="col-12 col-lg-3">
          <Panel
            title="My Reminder(s)"
            rightAction={
              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-outline-secondary">
                  <i className="bi bi-plus-circle me-1"></i> Add New
                </button>
                <button className="btn btn-sm btn-outline-secondary">Show All</button>
              </div>
            }
            iconClass="bi-alarm"
          >
            <EmptyState
              icon="bi-alarm"
              title="No reminder available."
              subtitle=""
              buttonText={null}
            />
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default Home;
