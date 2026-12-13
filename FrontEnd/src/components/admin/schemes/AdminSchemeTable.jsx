import React from "react";

export default function AdminSchemeTable({
  schemes = [],
  onRemove,
}) {
  return (
    <section className="admin-scheme-table-section">

      {/* Table Header */}
      <div className="admin-scheme-table-header">

        <div>
          <h2>
            Available Government Schemes
          </h2>

          <p>
            Government agricultural schemes currently
            available for farmers.
          </p>
        </div>

        <span className="admin-scheme-count">
          {schemes.length} Schemes
        </span>

      </div>

      {/* Table */}
      <div className="admin-scheme-table-wrapper">

        <table className="admin-scheme-table">

          <thead>
            <tr>
              <th>Scheme</th>
              <th>Category</th>
              <th>Eligibility</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {schemes.length > 0 ? (
              schemes.map((scheme) => (
                <tr key={scheme.id}>

                  {/* Scheme */}
                  <td>
                    <strong className="admin-scheme-name">
                      {scheme.name}
                    </strong>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="admin-scheme-category">
                      {scheme.category}
                    </span>
                  </td>

                  {/* Eligibility */}
                  <td>
                    {scheme.eligibility}
                  </td>

                  {/* Status */}
                  <td>
                    <span
                      className={`admin-scheme-status ${
                        scheme.status.toLowerCase()
                      }`}
                    >
                      {scheme.status}
                    </span>
                  </td>

                  {/* Remove */}
                  <td>
                    <button
                      type="button"
                      className="admin-scheme-remove-btn"
                      onClick={() => onRemove(scheme.id)}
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
                  className="admin-scheme-empty"
                >
                  No schemes found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}