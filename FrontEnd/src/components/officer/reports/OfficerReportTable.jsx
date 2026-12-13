export default function OfficerReportTable({
  reportsData = [],
  filters = {
    district: "All Districts",
    date: "All Dates",
  },
}) {
  const filteredReports = reportsData.filter((report) => {

    /* District Filter */
    const districtMatch =
      filters.district === "All Districts" ||
      report.district === filters.district;

    /* Date Filter */
    let dateMatch = true;

    if (filters.date !== "All Dates" && report.rawDate) {
      const today = new Date();
      const reportDate = report.rawDate;

      today.setHours(0, 0, 0, 0);

      const reportDateMidnight = new Date(reportDate);
      reportDateMidnight.setHours(0, 0, 0, 0);

      if (filters.date === "Today") {
        dateMatch = reportDateMidnight.getTime() === today.getTime();
      } else if (filters.date === "This Week") {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        dateMatch = reportDateMidnight >= startOfWeek;
      } else if (filters.date === "This Month") {
        dateMatch = reportDate.getMonth() === today.getMonth() && reportDate.getFullYear() === today.getFullYear();
      } else if (filters.date === "Last Month") {
        const lastMonth = new Date(today);
        lastMonth.setMonth(today.getMonth() - 1);
        dateMatch = reportDate.getMonth() === lastMonth.getMonth() && reportDate.getFullYear() === lastMonth.getFullYear();
      }
    } else if (filters.date !== "All Dates" && !report.rawDate) {
      dateMatch = false;
    }

    return districtMatch && dateMatch;
  });

  return (
    <section className="officer-report-table-section">

      {/* Table Header */}
      <div className="officer-report-table-header">
        <div>
          <h2>Crop Scan Reports</h2>

          <p>
            Reports generated from crop disease scans
            submitted by farmers.
          </p>
        </div>

        <span className="officer-report-count">
          {filteredReports.length} Reports
        </span>
      </div>

      {/* Table */}
      <div className="officer-report-table-wrapper">

        <table className="officer-report-table">

          <thead>
            <tr>
              <th>Crop</th>
              <th>Disease Detected</th>
              <th>District</th>
              <th>Farmer</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredReports.length > 0 ? (

              filteredReports.map((report) => (

                <tr key={report.id}>

                  <td>
                    <strong className="officer-report-name">
                      {report.crop}
                    </strong>
                  </td>

                  <td>
                    {report.disease}
                  </td>

                  <td>
                    {report.district}
                  </td>

                  <td>
                    {report.farmer}
                  </td>

                  <td>
                    {report.date}
                  </td>

                  <td>
                    <span className="officer-report-status">
                      {report.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="officer-report-download-button"
                      onClick={() =>
                        alert(
                          `Download report for ${report.crop}`
                        )
                      }
                    >
                      ↓ Download
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan="7"
                  className="officer-report-empty"
                >
                  No crop scan reports found for the
                  selected filters.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}