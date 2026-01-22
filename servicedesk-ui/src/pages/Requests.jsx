import { useMemo, useState } from "react";

const LicenseBanner = () => (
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
);

const Requests = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState({}); // {id: true}

  const rows = useMemo(
    () => [
      {
        id: 19670,
        subject: "Change In Approval Hierarchy",
        requester: "mohammed issifu",
        assignedTo: "SupportGroup, FunctionalTeam1...",
        dueBy: "-",
        status: "Assigned",
        createdDate: "20/01/2026 14:57",
        priority: "Normal",
        group: "Financial - Functional Team 1",
        technician: "Ernestina Nsakie",
      },
      {
        id: 19592,
        subject: "Change In Approval Hierarchy",
        requester: "EASTERN REGION-GI...",
        assignedTo: "SupportGroup, FunctionalTeam2...",
        dueBy: "-",
        status: "Resolved",
        createdDate: "13/01/2026 13:14",
        priority: "Normal",
        group: "Financial - Functional Team 2",
        technician: "Owusu Adarkwah",
      },
      {
        id: 19571,
        subject: "Additional Staff Set-up",
        requester: "ahmed yero umar",
        assignedTo: "SupportGroup, ServiceDesk",
        dueBy: "-",
        status: "Resolved",
        createdDate: "08/01/2026 12:57",
        priority: "Normal",
        group: "Financial - Service Desk Te...",
        technician: "Bernice Sarkodie",
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return rows;
    const q = query.toLowerCase();
    return rows.filter(
      (r) =>
        String(r.id).includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.requester.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q) ||
        r.group.toLowerCase().includes(q)
    );
  }, [rows, query]);

  const allChecked = filtered.length > 0 && filtered.every((r) => selected[r.id]);
  const toggleAll = (checked) => {
    const next = { ...selected };
    filtered.forEach((r) => {
      next[r.id] = checked;
    });
    setSelected(next);
  };

  const toggleOne = (id, checked) => {
    setSelected((prev) => ({ ...prev, [id]: checked }));
  };

  return (
    <div className="container-fluid mt-2">
      <LicenseBanner />

      {/* Toolbar */}
      <div className="req-toolbar mt-2">
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <div className="fw-semibold small d-flex align-items-center gap-2">
            <i className="bi bi-inbox"></i>
            <span>Requests Shared...</span>
          </div>

          <button className="btn btn-sm btn-outline-secondary">
            <i className="bi bi-plus-circle me-1"></i> New
          </button>

          <div className="dropdown">
            <button
              className="btn btn-sm btn-outline-secondary dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              Actions
            </button>
            <ul className="dropdown-menu">
              <li><button className="dropdown-item">Assign</button></li>
              <li><button className="dropdown-item">Resolve</button></li>
              <li><button className="dropdown-item">Close</button></li>
            </ul>
          </div>

          {/* Search */}
          <div className="input-group input-group-sm req-search">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>
            <input
              className="form-control"
              placeholder="Search requests..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <button className="btn btn-sm btn-outline-secondary" title="Refresh">
            <i className="bi bi-arrow-clockwise"></i>
          </button>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <div className="small text-muted">1 - {filtered.length} of {rows.length}</div>

          <div className="btn-group btn-group-sm">
            <button className="btn btn-outline-secondary" title="Prev">
              <i className="bi bi-chevron-left"></i>
            </button>
            <button className="btn btn-outline-secondary" title="Next">
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>

          {/* View toggles */}
          <div className="btn-group btn-group-sm">
            <button className="btn btn-outline-secondary" title="Grid">
              <i className="bi bi-grid-3x3-gap"></i>
            </button>
            <button className="btn btn-outline-secondary" title="List">
              <i className="bi bi-list-ul"></i>
            </button>
            <button className="btn btn-outline-secondary" title="Compact">
              <i className="bi bi-layout-three-columns"></i>
            </button>
          </div>

          <span className="badge text-bg-light border">
            Combined View <i className="bi bi-caret-down-fill ms-1"></i>
          </span>

          <span className="badge text-bg-light border">
            My All Tasks <span className="ms-1 text-muted">(0)</span>
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm mt-2">
        <div className="table-responsive">
          <table className="table table-sm mb-0 req-table align-middle">
            <thead>
              <tr>
                <th style={{ width: 34 }}>
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={(e) => toggleAll(e.target.checked)}
                  />
                </th>
                <th style={{ width: 60 }}>ID</th>
                <th style={{ minWidth: 220 }}>Subject</th>
                <th style={{ minWidth: 160 }}>Requester</th>
                <th style={{ minWidth: 190 }}>Assigned To</th>
                <th style={{ width: 90 }}>DueBy</th>
                <th style={{ width: 110 }}>Status</th>
                <th style={{ minWidth: 140 }}>Created Date</th>
                <th style={{ width: 110 }}>Priority</th>
                <th style={{ minWidth: 200 }}>Group</th>
                <th style={{ minWidth: 170 }}>Technician Name</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className={selected[r.id] ? "req-selected" : ""}>
                  <td>
                    <input
                      type="checkbox"
                      checked={!!selected[r.id]}
                      onChange={(e) => toggleOne(r.id, e.target.checked)}
                    />
                  </td>
                  <td className="small fw-semibold">{r.id}</td>
                  <td className="small">
                    <i className="bi bi-paperclip me-2 text-muted"></i>
                    {r.subject}
                  </td>
                  <td className="small">{r.requester}</td>
                  <td className="small text-muted">{r.assignedTo}</td>
                  <td className="small">{r.dueBy}</td>
                  <td className="small">
                    <span className={`badge ${r.status === "Resolved" ? "text-bg-info" : "text-bg-secondary"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="small">{r.createdDate}</td>
                  <td className="small d-flex align-items-center gap-2">
                    <span className="req-priority-dot" />
                    {r.priority}
                  </td>
                  <td className="small">{r.group}</td>
                  <td className="small">{r.technician}</td>
                </tr>
              ))}

              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center text-muted p-4">
                    No requests found.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Requests;
