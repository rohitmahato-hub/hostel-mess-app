import { useState } from "react";
import { AlertCircle, Search } from "lucide-react";

function AdminComplaints() {

  const [complaints, setComplaints] = useState([
    {
      id: 1,
      student: "Rahul Kumar",
      category: "Food Quality",
      description: "Food was not fresh.",
      anonymous: false,
      status: "Pending"
    },
    {
      id: 2,
      student: "Anonymous",
      category: "Hygiene",
      description: "Dining area needs cleaning.",
      anonymous: true,
      status: "In Progress"
    },
    {
      id: 3,
      student: "Amit Singh",
      category: "Food Quantity",
      description: "Insufficient food quantity.",
      anonymous: false,
      status: "Resolved"
    },
    {
      id: 4,
      student: "Priya Sharma",
      category: "Staff Behaviour",
      description: "Staff behaviour needs improvement.",
      anonymous: false,
      status: "Pending"
    }
  ]);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Update complaint status
  function handleStatusChange(id, newStatus) {

    setComplaints((previousComplaints) =>
      previousComplaints.map((complaint) =>
        complaint.id === id
          ? { ...complaint, status: newStatus }
          : complaint
      )
    );

  }

  // Search and filter complaints
  const filteredComplaints = complaints.filter((complaint) => {

    const matchesSearch =
      complaint.category.toLowerCase().includes(search.toLowerCase()) ||
      complaint.description.toLowerCase().includes(search.toLowerCase()) ||
      complaint.student.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" ||
      complaint.status === selectedStatus;

    return matchesSearch && matchesStatus;

  });

  const pendingCount = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const progressCount = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (

    <div className="admin-complaints-page">

      <div className="page-header">

        <h1>Complaint Management ⚠️</h1>

        <p>
          Review student complaints and manage their resolution.
        </p>

      </div>

      {/* Statistics */}

      <section className="complaint-stats">

        <div className="complaint-stat-card">
          <AlertCircle />
          <h2>{complaints.length}</h2>
          <p>Total Complaints</p>
        </div>

        <div className="complaint-stat-card">
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>

        <div className="complaint-stat-card">
          <h2>{progressCount}</h2>
          <p>In Progress</p>
        </div>

        <div className="complaint-stat-card">
          <h2>{resolvedCount}</h2>
          <p>Resolved</p>
        </div>

      </section>

      {/* Search and Filter */}

      <section className="complaint-controls">

        <div className="complaint-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search complaints..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >

          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>

        </select>

      </section>

      {/* Complaint List */}

      <section className="admin-complaint-list">

        <h2>All Student Complaints</h2>

        {filteredComplaints.length === 0 ? (

          <p className="no-complaints">
            No complaints found.
          </p>

        ) : (

          filteredComplaints.map((complaint) => (

            <div className="admin-complaint-card" key={complaint.id}>

              <div className="admin-complaint-top">

                <div>

                  <h3>{complaint.category}</h3>

                  <span>
                    Submitted by: {complaint.student}
                  </span>

                </div>

                <span className={`status ${complaint.status.toLowerCase().replace(" ", "-")}`}>
                  {complaint.status}
                </span>

              </div>

              <p>{complaint.description}</p>

              <div className="complaint-update">

                <label>Update Status:</label>

                <select
                  value={complaint.status}
                  onChange={(event) =>
                    handleStatusChange(
                      complaint.id,
                      event.target.value
                    )
                  }
                >

                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>

                </select>

              </div>

            </div>

          ))

        )}

      </section>

    </div>

  );

}

export default AdminComplaints;