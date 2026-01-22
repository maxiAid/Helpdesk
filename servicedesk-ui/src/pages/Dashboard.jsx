import { useMemo } from "react";

const CardShell = ({ title, right, children }) => {
  return (
    <div className="card shadow-sm dash-card h-100">
      <div className="card-header bg-white d-flex align-items-center justify-content-between dash-card-header">
        <div className="d-flex align-items-center gap-2">
          <span className="dash-title">{title}</span>
          <i className="bi bi-caret-down-fill dash-caret"></i>
        </div>

        <div className="d-flex align-items-center gap-2">{right}</div>
      </div>
      <div className="card-body p-0">{children}</div>
    </div>
  );
};

const MiniTable = ({ rows, cols }) => {
  return (
    <div className="table-responsive">
      <table className="table table-sm mb-0 align-middle dash-table">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c} className="small text-muted fw-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx}>
              {cols.map((c) => (
                <td key={c} className="small">
                  {r[c]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ChartPlaceholder = ({ legend }) => {
  return (
    <div className="p-3 dash-chart-wrap">
      <div className="dash-chart-box">
        <div className="text-muted small">[ Chart Area ]</div>
      </div>

      {legend ? (
        <div className="d-flex justify-content-center gap-3 mt-2 small text-muted">
          {legend.map((l) => (
            <span key={l.label} className="d-flex align-items-center gap-1">
              <span className="dash-dot" />
              {l.label} ({l.value})
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
};

const Dashboard = () => {
  // sample data (replace with API later)
  const requestsByTech = useMemo(
    () => [
      { Technician: "Total", "On-Hold": 0, Open: 0, OverDue: <span className="text-danger">0</span> },
    ],
    []
  );

  const taskSummary = useMemo(
    () => [{ Total: "Total", "Pending Tasks": 0 }],
    []
  );

  return (
    <div className="container-fluid mt-2">
      {/* License Violation Banner (like screenshot) */}
      <div className="dash-license">
        <div className="dash-license-title">License Violation</div>
        <div className="dash-license-body">
          <div className="dash-license-icon">
            <i className="bi bi-exclamation-triangle-fill"></i>
          </div>
          <div className="small">
            <div>
              You have created <b>82 technician logins</b>, But your license can support only{" "}
              <b>1 technician logins</b>. Please perform one of the following for continued service.
            </div>
            <div className="mt-2">Remove unwanted technician logins and restart the application.</div>
            <div className="mt-1">or</div>
            <div className="mt-1">Upgrade your license by writing to sales@manageengine.com.</div>
          </div>
        </div>
      </div>

      {/* Page header row */}
      <div className="d-flex align-items-center justify-content-between my-2">
        <div className="fw-semibold text-primary">Helpdesk</div>

        <div className="d-flex align-items-center gap-2">
          <div className="dropdown">
            <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
              <i className="bi bi-geo-alt me-1"></i> All Sites
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item">All Sites</button></li>
              <li><button className="dropdown-item">Site A</button></li>
              <li><button className="dropdown-item">Site B</button></li>
            </ul>
          </div>

          <div className="dropdown">
            <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
              <i className="bi bi-building me-1"></i> ICT-Data Centre S...
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item">ICT-Data Centre Services</button></li>
              <li><button className="dropdown-item">Network</button></li>
              <li><button className="dropdown-item">Applications</button></li>
            </ul>
          </div>

          <button className="btn btn-sm btn-outline-secondary" title="Refresh">
            <i className="bi bi-arrow-clockwise"></i>
          </button>

          <div className="dropdown">
            <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
              <i className="bi bi-plus-circle me-1"></i> New
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item">New Request</button></li>
              <li><button className="dropdown-item">New Task</button></li>
            </ul>
          </div>

          <button className="btn btn-sm btn-outline-secondary" title="Menu">
            <i className="bi bi-list"></i>
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="row g-2">
        {/* Requests by Technician */}
        <div className="col-12 col-lg-6">
          <CardShell title="Requests by Technician">
            <div className="p-2">
              <MiniTable
                cols={["Technician", "On-Hold", "Open", "OverDue"]}
                rows={requestsByTech}
              />
            </div>
          </CardShell>
        </div>

        {/* Request Summary */}
        <div className="col-12 col-lg-6">
          <CardShell
            title="Request Summary"
            right={
              <div className="dropdown">
                <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                  This week
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><button className="dropdown-item">This week</button></li>
                  <li><button className="dropdown-item">This month</button></li>
                  <li><button className="dropdown-item">This year</button></li>
                </ul>
              </div>
            }
          >
            <ChartPlaceholder
              legend={[
                { label: "Inbound", value: 0 },
                { label: "Completed", value: 0 },
                { label: "Overdue", value: 0 },
              ]}
            />
          </CardShell>
        </div>

        {/* Task Summary */}
        <div className="col-12 col-lg-6">
          <CardShell title="Task Summary">
            <div className="p-2">
              <MiniTable cols={["Total", "Pending Tasks"]} rows={taskSummary} />
            </div>
          </CardShell>
        </div>

        {/* Open Requests By Priority */}
        <div className="col-12 col-lg-6">
          <CardShell title="Open Requests By Priority">
            <ChartPlaceholder />
          </CardShell>
        </div>

        {/* SLA Violation By Priority */}
        <div className="col-12 col-lg-6">
          <CardShell title="SLA Violation By Priority">
            <ChartPlaceholder />
          </CardShell>
        </div>

        {/* Unassigned And Open Requests */}
        <div className="col-12 col-lg-6">
          <CardShell title="Unassigned And Open Requests">
            <ChartPlaceholder />
          </CardShell>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
