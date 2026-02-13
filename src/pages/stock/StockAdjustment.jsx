import { useState } from "react";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/stock-adjustment.css";

function StockAdjustment() {
  const [formData, setFormData] = useState({
    item: "rice",
    adjustmentType: "increase",
    quantity: "",
    reason: "",
  });

  const [adjustmentHistory] = useState([
    { item: "Rice", type: "Increase", quantity: 50, reason: "Damaged stock received", date: "2024-02-01" },
    { item: "Sugar", type: "Decrease", quantity: 20, reason: "Stock discrepancy found", date: "2024-01-30" },
  ]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!formData.quantity) {
      alert("Please enter a quantity");
      return;
    }
    console.log("Stock Adjustment Data:", formData);
    alert("Stock adjustment saved successfully!");
    setFormData({ item: "rice", adjustmentType: "increase", quantity: "", reason: "" });
  };

  const handleReset = () => {
    setFormData({ item: "rice", adjustmentType: "increase", quantity: "", reason: "" });
  };

  return (
    <div className="stock-adjustment-container">
      <div className="adjustment-header">
        <div className="header-content">
          <h1>Stock Adjustment</h1>
          <p className="header-subtitle">Adjust stock levels due to damages, discrepancies, or other reasons</p>
        </div>
      </div>

      <div className="adjustment-content">
        <div className="adjustment-form-section">
          <div className="form-header">
            <h2>Adjustment Form</h2>
            <p className="form-description">Enter stock adjustment details below</p>
          </div>

          <form className="adjustment-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="item">Select Item *</label>
                <select
                  id="item"
                  name="item"
                  value={formData.item}
                  onChange={handleChange}
                  className="form-control"
                >
                  <option value="rice">Rice</option>
                  <option value="sugar">Sugar</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="adjustmentType">Adjustment Type *</label>
                <select
                  id="adjustmentType"
                  name="adjustmentType"
                  value={formData.adjustmentType}
                  onChange={handleChange}
                  className="form-control"
                >
                  <option value="increase">Increase (+)</option>
                  <option value="decrease">Decrease (-)</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity *</label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  className="form-control"
                  min="0"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="reason">Reason for Adjustment</label>
                <textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Enter reason (e.g., Damaged stock, Stock discrepancy, etc.)"
                  className="form-control textarea"
                  rows="4"
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-save" onClick={handleSave}>
                <span className="btn-icon"><AppIcon name="check" /></span>
                Save Adjustment
              </button>
              <button type="button" className="btn-reset" onClick={handleReset}>
                <span className="btn-icon"><AppIcon name="close" /></span>
                Clear Form
              </button>
            </div>
          </form>
        </div>

        <div className="adjustment-history-section">
          <div className="history-header">
            <h2>Recent Adjustments</h2>
            <p className="history-description">Track all stock adjustments made in your system</p>
          </div>

          <div className="table-container">
            <table className="data-table adjustment-history-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th className="center">Type</th>
                  <th className="center">Quantity</th>
                  <th>Reason</th>
                  <th className="center">Date</th>
                </tr>
              </thead>

              <tbody>
                {adjustmentHistory.map((record, index) => (
                  <tr key={index}>
                    <td className="item-name">{record.item}</td>
                    <td className="center">
                      <span className={`type-badge ${record.type.toLowerCase()}`}>
                        {record.type}
                      </span>
                    </td>
                    <td className="center amount">{record.quantity}</td>
                    <td className="reason-text">{record.reason}</td>
                    <td className="center date">{record.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h3><AppIcon name="clipboard" /> Important Notes</h3>
          <ul>
            <li>All adjustments are recorded and tracked for audit purposes</li>
            <li>Always provide a reason for stock adjustments</li>
            <li>Increases add stock, decreases subtract from current stock</li>
            <li>Adjustments cannot be made for service items</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default StockAdjustment;
