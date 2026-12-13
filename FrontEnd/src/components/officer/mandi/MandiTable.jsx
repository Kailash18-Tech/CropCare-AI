export default function MandiTable({
  mandiData = [],
  selectedDistrict = "Tiruppur",
}) {
  const prices = mandiData;

  return (
    <div className="mandi-table-card">

      <div className="mandi-table-header">
        <div>
          <h2>Mandi Prices</h2>

          <p>
            Current crop prices in {selectedDistrict} district.
          </p>
        </div>

        <span className="mandi-price-count">
          {prices.length} Updates
        </span>
      </div>

      <div className="mandi-table-wrapper">

        <table className="mandi-table">

          <thead>
            <tr>
              <th>Mandi</th>
              <th>Crop</th>
              <th>Price / Quintal</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {prices.map((item, index) => (
              <tr key={`${item.mandi}-${item.crop}-${index}`}>
                <td>
                  <strong className="mandi-name">
                    {item.mandi}
                  </strong>
                </td>

                <td>{item.crop}</td>

                <td>
                  <strong className="mandi-price">
                    {item.price}
                  </strong>
                </td>

                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}