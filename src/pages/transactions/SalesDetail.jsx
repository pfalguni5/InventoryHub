import { useParams, useNavigate } from "react-router-dom";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/item-detail.css";

function SalesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample data - in a real app, this would come from an API
  const allSales = [
    {
      id: 1,
      invoiceNumber: "SAL-2026-0203-001",
      date: "2026-02-03",
      customer: "ABC Traders",
      items: [
        { name: "Rice", type: "Goods", qty: 10, unit: "kg", rate: 50, gst: 5, amount: 525 },
        { name: "Wheat Flour", type: "Goods", qty: 5, unit: "kg", rate: 35, gst: 5, amount: 183.75 },
        { name: "Ghee", type: "Goods", qty: 2, unit: "litre", rate: 800, gst: 5, amount: 1680 },
        { name: "Sugar", type: "Goods", qty: 10, unit: "kg", rate: 45, gst: 5, amount: 472.5 },
      ],
      subtotal: 32500,
      gstAmount: 2500,
      total: 35000,
      status: "Completed",
    },
    {
      id: 2,
      invoiceNumber: "SAL-2026-0202-023",
      date: "2026-02-02",
      customer: "XYZ Services",
      items: [
        { name: "Consulting Services", type: "Service", qty: 8, unit: "hour", rate: 500, gst: 18, amount: 4720 },
        { name: "Rice", type: "Goods", qty: 50, unit: "kg", rate: 50, gst: 5, amount: 2625 },
      ],
      subtotal: 45000,
      gstAmount: 7500,
      total: 52500,
      status: "Completed",
    },
    {
      id: 3,
      invoiceNumber: "SAL-2026-0201-067",
      date: "2026-02-01",
      customer: "ABC Traders",
      items: [
        { name: "Ghee", type: "Goods", qty: 5, unit: "litre", rate: 800, gst: 5, amount: 4200 },
        { name: "Rice", type: "Goods", qty: 20, unit: "kg", rate: 50, gst: 5, amount: 1050 },
      ],
      subtotal: 13000,
      gstAmount: 2000,
      total: 15000,
      status: "Pending",
    },
  ];

  const sale = allSales.find((s) => s.id === parseInt(id));

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      Completed: { bg: "#d4edda", color: "#155724" },
      Pending: { bg: "#fff3cd", color: "#856404" },
      Cancelled: { bg: "#f8d7da", color: "#721c24" },
    };
    return statusStyles[status] || statusStyles.Pending;
  };

  if (!sale) {
    return (
      <div>
        <h2 className="page-title">Invoice Not Found</h2>
        <button className="btn-primary" onClick={() => navigate("/app/sales")}>
          Back to Sales
        </button>
      </div>
    );
  }

  const statusBadge = getStatusBadge(sale.status);

  return (
    <div className="detail-container">
      <div className="detail-header">
        <div>
          <button className="btn-back" onClick={() => navigate("/app/sales")}>
            <AppIcon name="back" /> Back
          </button>
          <h2 className="page-title">{sale.invoiceNumber}</h2>
        </div>
        <button className="btn-edit-top" onClick={() => navigate(`/app/sales/edit/${sale.id}`)}>
          <AppIcon name="edit" /> Edit
        </button>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <h3 className="section-title">Invoice Details</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Invoice Number</label>
              <span>{sale.invoiceNumber}</span>
            </div>
            <div className="detail-row">
              <label>Invoice Date</label>
              <span>{new Date(sale.date).toLocaleDateString("en-IN")}</span>
            </div>
            <div className="detail-row">
              <label>Customer</label>
              <span>{sale.customer}</span>
            </div>
            <div className="detail-row">
              <label>Status</label>
              <span>
                <span
                  className="status-badge"
                  style={{
                    backgroundColor: statusBadge.bg,
                    color: statusBadge.color,
                    padding: "4px 12px",
                    borderRadius: "4px",
                    display: "inline-block",
                  }}
                >
                  {sale.status}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="detail-section">
          <h3 className="section-title">Items</h3>
          <div className="table-container" style={{ marginTop: "15px" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Item Type</th>
                  <th>Qty</th>
                  <th>Unit</th>
                  <th>Rate</th>
                  <th>GST %</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {sale.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>
                      <span
                        className="type-badge"
                        style={{
                          backgroundColor: item.type === "Goods" ? "#e3f2fd" : "#f3e5f5",
                          color: item.type === "Goods" ? "#1976d2" : "#7b1fa2",
                          padding: "4px 12px",
                          borderRadius: "4px",
                          display: "inline-block",
                        }}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td>{item.qty}</td>
                    <td>{item.unit}</td>
                    <td>{formatCurrency(item.rate)}</td>
                    <td>{item.gst}%</td>
                    <td>{formatCurrency(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="divider"></div>

        <div className="detail-section">
          <h3 className="section-title">Summary</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Subtotal</label>
              <span>{formatCurrency(sale.subtotal)}</span>
            </div>
            <div className="detail-row">
              <label>GST Amount</label>
              <span>{formatCurrency(sale.gstAmount)}</span>
            </div>
            <div className="detail-row">
              <label>Total Amount</label>
              <span style={{ fontWeight: "bold", fontSize: "16px" }}>{formatCurrency(sale.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesDetail;
