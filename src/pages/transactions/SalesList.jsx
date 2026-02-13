import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SalesList() {
  const navigate = useNavigate();
  
  const [sales] = useState([
    {
      id: 1,
      invoiceNumber: "SAL-2026-0203-001",
      date: "2026-02-03",
      customer: "ABC Traders",
      items: 4,
      total: 35000,
      status: "Completed",
    },
    {
      id: 2,
      invoiceNumber: "SAL-2026-0202-023",
      date: "2026-02-02",
      customer: "XYZ Services",
      items: 6,
      total: 52500,
      status: "Completed",
    },
    {
      id: 3,
      invoiceNumber: "SAL-2026-0201-067",
      date: "2026-02-01",
      customer: "ABC Traders",
      items: 2,
      total: 15000,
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
    navigate(`/app/sales/${id}`);
  };

  return (
    <div>
      <h2 className="page-title">Sales Invoices</h2>

      <div className="list-header">
        <button className="btn-new" onClick={() => navigate("/app/sales/new")}>
          + New Sales Invoice
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice Number</th>
              <th>Customer</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sales.length > 0 ? (
              sales.map((sale) => {
                const statusBadge = getStatusBadge(sale.status);
                return (
                  <tr 
                    key={sale.id}
                    onClick={() => handleRowClick(sale.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className="invoice-number">{sale.invoiceNumber}</td>
                    <td>{sale.customer}</td>
                    <td className="amount">{formatCurrency(sale.total)}</td>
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
                  No sales invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SalesList;
