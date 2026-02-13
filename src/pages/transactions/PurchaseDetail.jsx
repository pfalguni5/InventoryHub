import { useParams, useNavigate } from "react-router-dom";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/item-detail.css";

function PurchaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample data - in a real app, this would come from an API
  const allPurchases = [
    {
      id: 1,
      invoiceNumber: "PUR-2026-0203-001",
      date: "2026-02-03",
      supplier: "ABC Traders",
      items: [
        { name: "Rice", type: "Goods", qty: 100, unit: "kg", rate: 40, gst: 5, amount: 4200 },
        { name: "Wheat Flour", type: "Goods", qty: 50, unit: "kg", rate: 28, gst: 5, amount: 1470 },
        { name: "Ghee", type: "Goods", qty: 20, unit: "litre", rate: 680, gst: 5, amount: 14280 },
        { name: "Sugar", type: "Goods", qty: 80, unit: "kg", rate: 38, gst: 5, amount: 3192 },
        { name: "Oil", type: "Goods", qty: 40, unit: "litre", rate: 120, gst: 5, amount: 5040 },
      ],
      subtotal: 41000,
      gstAmount: 4000,
      total: 45000,
      status: "Completed",
    },
    {
      id: 2,
      invoiceNumber: "PUR-2026-0202-045",
      date: "2026-02-02",
      supplier: "XYZ Supplies",
      items: [
        { name: "Consulting Services", type: "Service", qty: 10, unit: "hour", rate: 400, gst: 18, amount: 4720 },
        { name: "Rice", type: "Goods", qty: 200, unit: "kg", rate: 40, gst: 5, amount: 8400 },
        { name: "Ghee", type: "Goods", qty: 15, unit: "litre", rate: 680, gst: 5, amount: 10710 },
      ],
      subtotal: 25000,
      gstAmount: 3500,
      total: 28500,
      status: "Completed",
    },
    {
      id: 3,
      invoiceNumber: "PUR-2026-0201-089",
      date: "2026-02-01",
      supplier: "ABC Traders",
      items: [
        { name: "Rice", type: "Goods", qty: 500, unit: "kg", rate: 40, gst: 5, amount: 21000 },
        { name: "Wheat Flour", type: "Goods", qty: 200, unit: "kg", rate: 28, gst: 5, amount: 5880 },
        { name: "Sugar", type: "Goods", qty: 300, unit: "kg", rate: 38, gst: 5, amount: 11970 },
        { name: "Oil", type: "Goods", qty: 100, unit: "litre", rate: 120, gst: 5, amount: 12600 },
        { name: "Ghee", type: "Goods", qty: 10, unit: "litre", rate: 680, gst: 5, amount: 7140 },
        { name: "Salt", type: "Goods", qty: 50, unit: "kg", rate: 20, gst: 5, amount: 1050 },
        { name: "Tea", type: "Goods", qty: 20, unit: "kg", rate: 200, gst: 5, amount: 4200 },
        { name: "Coffee", type: "Goods", qty: 10, unit: "kg", rate: 400, gst: 5, amount: 4200 },
      ],
      subtotal: 56000,
      gstAmount: 6000,
      total: 62000,
      status: "Pending",
    },
  ];

  const purchase = allPurchases.find((p) => p.id === parseInt(id));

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

  if (!purchase) {
    return (
      <div>
        <h2 className="page-title">Invoice Not Found</h2>
        <button className="btn-primary" onClick={() => navigate("/app/purchase")}>
          Back to Purchases
        </button>
      </div>
    );
  }

  const statusBadge = getStatusBadge(purchase.status);

  return (
    <div className="detail-container">
      <div className="detail-header">
        <div>
          <button className="btn-back" onClick={() => navigate("/app/purchase")}>
            <AppIcon name="back" /> Back
          </button>
          <h2 className="page-title">{purchase.invoiceNumber}</h2>
        </div>
        <button className="btn-edit-top" onClick={() => navigate(`/app/purchase/edit/${purchase.id}`)}>
          <AppIcon name="edit" /> Edit
        </button>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <h3 className="section-title">Invoice Details</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Invoice Number</label>
              <span>{purchase.invoiceNumber}</span>
            </div>
            <div className="detail-row">
              <label>Invoice Date</label>
              <span>{new Date(purchase.date).toLocaleDateString("en-IN")}</span>
            </div>
            <div className="detail-row">
              <label>Supplier</label>
              <span>{purchase.supplier}</span>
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
                  {purchase.status}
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
                {purchase.items.map((item, index) => (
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
              <span>{formatCurrency(purchase.subtotal)}</span>
            </div>
            <div className="detail-row">
              <label>GST Amount</label>
              <span>{formatCurrency(purchase.gstAmount)}</span>
            </div>
            <div className="detail-row">
              <label>Total Amount</label>
              <span style={{ fontWeight: "bold", fontSize: "16px" }}>{formatCurrency(purchase.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PurchaseDetail;
