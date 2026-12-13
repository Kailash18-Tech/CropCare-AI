import React from "react";
import { useAuth } from "../../../context/AuthContext";

const ManageAdminTable = ({
  admins,
  onDeleteAdmin,
}) => {
  const { currentUser } = useAuth();

  return (
    <div className="manage-admin-table-wrapper">

      <table className="manage-admin-table">

        <thead>
          <tr>
            <th>Admin Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {admins.length > 0 ? (
            admins.map((admin) => (
              <tr key={admin.userId || admin.id}>

                {/* Admin Name */}
                <td>
                  <div className="manage-admin-name">

                    <div className="manage-admin-avatar">
                      {(admin.fullName || admin.name || "A").charAt(0).toUpperCase()}
                    </div>

                    <span>
                      {admin.fullName || admin.name}
                    </span>

                  </div>
                </td>

                {/* Email */}
                <td>
                  <span className="manage-admin-email">
                    {admin.email}
                  </span>
                </td>

                {/* Phone */}
                <td>
                  <span className="manage-admin-id">
                    {admin.phone || "N/A"}
                  </span>
                </td>

                {/* Role */}
                <td>
                  <span
                    className={`manage-admin-role ${
                      admin.role === "ADMIN"
                        ? "super-admin"
                        : ""
                    }`}
                  >
                    {admin.role}
                  </span>
                </td>

                {/* Actions */}
                <td>
                  <div className="manage-admin-actions">

                    {(!currentUser || currentUser.userId !== admin.userId) && (
                      <button
                        type="button"
                        className="manage-admin-delete-btn"
                        style={{ color: "red", border: "1px solid red", padding: "5px 10px", borderRadius: "4px", cursor: "pointer", background: "transparent" }}
                        onClick={() => onDeleteAdmin(admin.userId)}
                      >
                        Remove
                      </button>
                    )}

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="manage-admin-empty"
              >
                No administrators found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
};

export default ManageAdminTable;