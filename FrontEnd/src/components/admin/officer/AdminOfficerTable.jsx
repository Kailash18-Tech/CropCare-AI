import React from "react";

const AdminOfficerTable = ({ officers, onDeleteOfficer }) => {
  return (
    <section className="manage-officer-table-section">

      {/* Section Header */}
      <div className="manage-officer-section-header">
        <div>
          <h2>District Officers</h2>

          <p>
            View officers registered on the CropCare AI platform.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="manage-officer-table-wrapper">

        <table className="manage-officer-table">

          <thead>
            <tr>
              <th>Officer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>District</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {officers.length > 0 ? (
              officers.map((officer) => (
                <tr key={officer.id || officer.userId}>

                  {/* Officer Name */}
                  <td>
                    <div className="manage-officer-name">

                      <div className="manage-officer-avatar">
                        {(officer.fullName || officer.name || "?")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {officer.fullName || officer.name}
                      </span>

                    </div>
                  </td>

                  {/* Email */}
                  <td>
                    <span className="manage-officer-email">
                      {officer.email}
                    </span>
                  </td>

                  {/* Phone */}
                  <td>
                    <span className="manage-officer-phone">
                      {officer.phone || "N/A"}
                    </span>
                  </td>

                  {/* District */}
                  <td>
                    <span className="manage-officer-district">
                      {officer.district || "N/A"}
                    </span>
                  </td>

                  {/* Action */}
                  <td>
                    <button
                      onClick={() => onDeleteOfficer && onDeleteOfficer(officer.userId)}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#ffebee",
                        color: "#c62828",
                        border: "1px solid #ffcdd2",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "500",
                        fontSize: "0.85rem"
                      }}
                    >
                      Remove
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="manage-officer-empty"
                >
                  No officers found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default AdminOfficerTable;