import { useNavigate } from "react-router-dom";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/stock.css";

function StockOverview() {
  const navigate = useNavigate();

  return (
    <div className="stock-overview-container">
      <div className="stock-page-header">
        <div className="header-content">
          <h1>Stock Overview</h1>
          <p className="header-subtitle">Monitor and manage your inventory stock levels</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => navigate("/app/stock/opening")}>
            <span className="btn-icon"><AppIcon name="openingStock" /></span>
            Opening Stock
          </button>
          <button className="btn-secondary" onClick={() => navigate("/app/stock/adjustment")}>
            <span className="btn-icon"><AppIcon name="stockAdjustment" /></span>
            Adjust Stock
          </button>
        </div>
      </div>

      <div className="stock-stats">
        <div className="stat-card">
          <div className="stat-icon"><AppIcon name="chart" /></div>
          <div className="stat-content">
            <p className="stat-label">Total Items</p>
            <p className="stat-value">2</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><AppIcon name="warning" /></div>
          <div className="stat-content">
            <p className="stat-label">Low Stock Items</p>
            <p className="stat-value">1</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><AppIcon name="success" /></div>
          <div className="stat-content">
            <p className="stat-label">In Stock</p>
            <p className="stat-value">1</p>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h2>Item Stock Details</h2>
          <p className="table-description">Current stock levels and status for all items</p>
        </div>
        <div className="table-container">
          <table className="data-table stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Unit</th>
                <th className="center">Current Stock</th>
                <th className="center">Opening Stock</th>
                <th className="center">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="item-name">Rice</td>
                <td>kg</td>
                <td className="center amount">120</td>
                <td className="center amount">100</td>
                <td className="center">
                  <span className="status-badge status-ok">In Stock</span>
                </td>
              </tr>

              <tr>
                <td className="item-name">Sugar</td>
                <td>kg</td>
                <td className="center amount">8</td>
                <td className="center amount">50</td>
                <td className="center">
                  <span className="status-badge status-low">Low Stock</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StockOverview;
