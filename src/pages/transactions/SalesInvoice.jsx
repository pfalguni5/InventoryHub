import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SalesInvoice() {
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [customers, setCustomers] = useState([
    { id: 1, name: "ABC Traders" },
    { id: 2, name: "XYZ Services" },
  ]);

  const [invoiceMode, setInvoiceMode] = useState("auto");
  const [manualInvoiceNumber, setManualInvoiceNumber] = useState("");
  const [autoInvoiceNumber, setAutoInvoiceNumber] = useState("");
  const [itemType, setItemType] = useState("Goods");

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const sequence = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    setAutoInvoiceNumber(`SAL-${year}-${month}${day}-${sequence}`);
  }, []);

  const handleAddNewCustomer = () => {
    if (newCustomerName.trim()) {
      const newCustomer = {
        id: customers.length + 1,
        name: newCustomerName,
      };
      setCustomers([...customers, newCustomer]);
      setSelectedCustomer(newCustomer.id.toString());
      setNewCustomerName("");
      setShowNewCustomer(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Sales Invoice</h2>

      <div className="card">
        <div className="form-group">
          <label>Customer *</label>
          <div className="customer-selector">
            <select
              value={selectedCustomer}
              onChange={(e) => {
                if (e.target.value === "new") {
                  setShowNewCustomer(true);
                } else {
                  setSelectedCustomer(e.target.value);
                  setShowNewCustomer(false);
                }
              }}
              className="customer-dropdown"
            >
              <option value="">-- Select Customer --</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
              <option value="new">+ Add New Customer</option>
            </select>
          </div>

          {showNewCustomer && (
            <div className="new-customer-form">
              <input
                type="text"
                placeholder="Enter customer name"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                className="new-customer-input"
              />
              <button
                onClick={handleAddNewCustomer}
                className="btn-add-customer"
              >
                Create
              </button>
              <button
                onClick={() => {
                  setShowNewCustomer(false);
                  setNewCustomerName("");
                }}
                className="btn-cancel-customer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Invoice Number *</label>
          <div className="invoice-mode-selector">
            <div className="mode-toggle">
              <button
                className={`mode-btn ${invoiceMode === "auto" ? "active" : ""}`}
                onClick={() => setInvoiceMode("auto")}
              >
                Auto Generate
              </button>
              <button
                className={`mode-btn ${invoiceMode === "manual" ? "active" : ""}`}
                onClick={() => setInvoiceMode("manual")}
              >
                Manual Entry
              </button>
            </div>

            {invoiceMode === "auto" ? (
              <div className="auto-invoice-display">
                <p className="auto-invoice-label">Generated Invoice Number:</p>
                <div className="auto-invoice-number">{autoInvoiceNumber}</div>
              </div>
            ) : (
              <input
                type="text"
                placeholder="Enter invoice number"
                value={manualInvoiceNumber}
                onChange={(e) => setManualInvoiceNumber(e.target.value)}
                className="manual-invoice-input"
              />
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Invoice Date *</label>
          <input type="date" />
        </div>

        <hr />

        <h4>Items</h4>

        <div style={{ display: "flex", gap: "14px", marginBottom: "14px", alignItems: "flex-end" }}>
          <div style={{ flex: 2 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>Item Type</label>
            <select 
              value={itemType}
              onChange={(e) => setItemType(e.target.value)}
              style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
            >
              <option>Goods</option>
              <option>Service</option>
            </select>
          </div>
          <div style={{ flex: 2 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>Item</label>
            <input placeholder="Select or enter item" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>Unit</label>
            <select style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}>
              {itemType === "Service" ? (
                <>
                  <option>hour</option>
                  <option>day</option>
                  <option>month</option>
                </>
              ) : (
                <>
                  <option>kg</option>
                  <option>gram</option>
                  <option>liter</option>
                  <option>ml</option>
                  <option>ton</option>
                  <option>pcs</option>
                  <option>box</option>
                  <option>packet</option>
                  <option>carton</option>
                  <option>bag</option>
                  <option>mtr</option>
                  <option>foot</option>
                </>
              )}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>Qty</label>
            <input placeholder="0" type="number" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>Rate</label>
            <input placeholder="0" type="number" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: "13px", fontWeight: "600", marginBottom: "6px", display: "block", color: "#666" }}>GST %</label>
            <input placeholder="0" type="number" />
          </div>
        </div>

        <button style={{ marginTop: "14px" }}>Add Item</button>

        <hr />

        <h4>Total: ₹ 0.00</h4>

        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          <button className="btn-save" style={{ padding: "8px 16px", fontSize: "13px" }}>Save Invoice</button>
          <button
            className="secondary"
            onClick={() => navigate("/app/ewaybillform")}
            style={{ padding: "8px 24px", fontSize: "14px" }}
          >
            Generate E-Way Bill
          </button>
        </div>
      </div>

      {/* E-Way Bill Button (always visible for now) */}
    </div>
  );
}

export default SalesInvoice;
