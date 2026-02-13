import { useState } from "react";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/opening-stock.css";

function OpeningStock() {
  const [formData, setFormData] = useState({
    rice: "",
    sugar: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Opening Stock Data:", formData);
    alert("Opening stock saved successfully!");
  };

  return (
    <div className="opening-stock-container">
      <div className="opening-stock-header">
        <div className="header-content">
          <h1>Opening Stock Entry</h1>
          <p className="header-subtitle">Set the initial stock quantity for each item</p>
        </div>
      </div>

      <div className="opening-stock-form-section">
        <div className="form-header">
          <h2>Stock Entry Form</h2>
          <p className="form-description">Enter the opening stock quantity for each item in your inventory</p>
        </div>

        <div className="table-container">
          <table className="data-table opening-stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Unit</th>
                <th className="center">Opening Stock Quantity</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="item-name">Rice</td>
                <td className="unit-cell">kg</td>
                <td className="input-cell">
                  <input
                    type="number"
                    name="rice"
                    value={formData.rice}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    className="stock-input"
                    min="0"
                  />
                </td>
              </tr>

              <tr>
                <td className="item-name">Sugar</td>
                <td className="unit-cell">kg</td>
                <td className="input-cell">
                  <input
                    type="number"
                    name="sugar"
                    value={formData.sugar}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    className="stock-input"
                    min="0"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="form-actions">
          <button className="btn-save" onClick={handleSave}>
            <span className="btn-icon"><AppIcon name="check" /></span>
            Save Opening Stock
          </button>
          <button className="btn-reset" onClick={() => setFormData({ rice: "", sugar: "" })}>
            <span className="btn-icon"><AppIcon name="close" /></span>
            Clear Form
          </button>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h3><AppIcon name="instructions" /> Instructions</h3>
          <ul>
            <li>Enter the initial stock quantity for each item</li>
            <li>Quantities must be non-negative numbers</li>
            <li>This data will be recorded as your opening balance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default OpeningStock;
