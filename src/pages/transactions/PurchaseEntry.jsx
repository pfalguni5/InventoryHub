import { useState, useEffect } from "react";

function PurchaseEntry() {
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [showNewSupplier, setShowNewSupplier] = useState(false);
  const [newSupplierName, setNewSupplierName] = useState("");
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: "ABC Traders" },
    { id: 2, name: "XYZ Supplies" },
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
    setAutoInvoiceNumber(`PUR-${year}-${month}${day}-${sequence}`);
  }, []);

  const handleAddNewSupplier = () => {
    if (newSupplierName.trim()) {
      const newSupplier = {
        id: suppliers.length + 1,
        name: newSupplierName,
      };
      setSuppliers([...suppliers, newSupplier]);
      setSelectedSupplier(newSupplier.id.toString());
      setNewSupplierName("");
      setShowNewSupplier(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Purchase Entry</h2>

      <div className="card">
        <div className="form-group">
          <label>Supplier *</label>
          <div className="supplier-selector">
            <select
              value={selectedSupplier}
              onChange={(e) => {
                if (e.target.value === "new") {
                  setShowNewSupplier(true);
                } else {
                  setSelectedSupplier(e.target.value);
                  setShowNewSupplier(false);
                }
              }}
              className="supplier-dropdown"
            >
              <option value="">-- Select Supplier --</option>
              {suppliers.map((supplier) => (
                <option key={supplier.id} value={supplier.id}>
                  {supplier.name}
                </option>
              ))}
              <option value="new">+ Add New Supplier</option>
            </select>
          </div>

          {showNewSupplier && (
            <div className="new-supplier-form">
              <input
                type="text"
                placeholder="Enter supplier name"
                value={newSupplierName}
                onChange={(e) => setNewSupplierName(e.target.value)}
                className="new-supplier-input"
              />
              <button
                onClick={handleAddNewSupplier}
                className="btn-add-supplier"
              >
                Create
              </button>
              <button
                onClick={() => {
                  setShowNewSupplier(false);
                  setNewSupplierName("");
                }}
                className="btn-cancel-supplier"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Purchase Invoice Number *</label>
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

        <button className="btn-save">Save Purchase</button>
      </div>
    </div>
  );
}

export default PurchaseEntry;
