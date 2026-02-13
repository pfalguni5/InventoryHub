import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PurchaseList() {
  const navigate = useNavigate();
  
  const [purchases] = useState([
    {
      id: 1,
      invoiceNumber: "PUR-2026-0203-001",
      date: "2026-02-03",
      supplier: "ABC Traders",
      items: 5,
      total: 45000,
      status: "Completed",
    },
    {
      id: 2,
      invoiceNumber: "PUR-2026-0202-045",
      date: "2026-02-02",
      supplier: "XYZ Supplies",
      items: 3,
      total: 28500,
      status: "Completed",
    },
    {
      id: 3,
      invoiceNumber: "PUR-2026-0201-089",
      date: "2026-02-01",
      supplier: "ABC Traders",
      items: 8,
      total: 62000,
      status: "Pending",
    },
  ]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      Completed: { bg: "#d4edda", color: "#155724", text: "Completed" },
      Pending: { bg: "#fff3cd", color: "#856404", text: "Pending" },
      Cancelled: { bg: "#f8d7da", color: "#721c24", text: "Cancelled" },
    };
    return statusStyles[status] || statusStyles.Pending;
  };

  const handleRowClick = (id) => {
    navigate(`/app/purchase/${id}`);
  };

  return (
    <div>
      <h2 className="page-title">Purchase Invoices</h2>

      <div className="list-header">
        <button className="btn-new" onClick={() => navigate("/app/purchase/new")}>
          + New Purchase Entry
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice Number</th>
              <th>Supplier</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {purchases.length > 0 ? (
              purchases.map((purchase) => {
                const statusBadge = getStatusBadge(purchase.status);
                return (
                  <tr 
                    key={purchase.id}
                    onClick={() => handleRowClick(purchase.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className="invoice-number">{purchase.invoiceNumber}</td>
                    <td>{purchase.supplier}</td>
                    <td className="amount">{formatCurrency(purchase.total)}</td>
                    <td>
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: statusBadge.bg,
                          color: statusBadge.color,
                        }}
                      >
                        {statusBadge.text}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="no-data">
                  No purchase invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PurchaseList;
