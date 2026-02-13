import { useState } from "react";
import AppIcon from "../../components/common/AppIcon";
import "../../styles/ewaybill.css";

function EWayBillForm() {
  const [mode, setMode] = useState("Road");
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    invoiceNumber: "",
    invoiceDate: "",
    customerName: "",
    totalValue: "",
    fromGSTIN: "",
    fromBusiness: "",
    fromState: "",
    toGSTIN: "",
    toParty: "",
    toState: "",
    transporterID: "",
    transporterName: "",
    transportDocNo: "",
    transportDocDate: "",
    vehicleNumber: "",
    distance: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.invoiceNumber.trim()) {
      newErrors.invoiceNumber = "Invoice Number is required";
    }
    if (!formData.invoiceDate) {
      newErrors.invoiceDate = "Invoice Date is required";
    }
    if (!formData.customerName.trim()) {
      newErrors.customerName = "Customer Name is required";
    }
    if (!formData.totalValue) {
      newErrors.totalValue = "Total Invoice Value is required";
    } else if (parseFloat(formData.totalValue) <= 0) {
      newErrors.totalValue = "Total Invoice Value must be greater than 0";
    }

    if (!formData.fromGSTIN.trim()) {
      newErrors.fromGSTIN = "Seller GSTIN is required";
    } else if (!/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z\d{1}$/.test(formData.fromGSTIN)) {
      newErrors.fromGSTIN = "Invalid GSTIN format";
    }
    if (!formData.fromState) {
      newErrors.fromState = "Seller State is required";
    }
    if (!formData.toGSTIN.trim()) {
      newErrors.toGSTIN = "Buyer GSTIN is required";
    } else if (!/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z\d{1}$/.test(formData.toGSTIN)) {
      newErrors.toGSTIN = "Invalid GSTIN format";
    }
    if (!formData.toState) {
      newErrors.toState = "Buyer State is required";
    }

    if (formData.transporterName && !formData.transportDocNo) {
      newErrors.transportDocNo = "Transport Document No is required when Transporter Name is provided";
    }

    if (mode === "Road" && !formData.vehicleNumber.trim()) {
      newErrors.vehicleNumber = "Vehicle Number is required for Road transport";
    }
    if (formData.distance && parseFloat(formData.distance) < 0) {
      newErrors.distance = "Distance cannot be negative";
    }

    return newErrors;
  };

  const handleGenerateEWayBill = () => {
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="ewaybill-container">
      <div className="ewaybill-header">
        <h1 className="ewaybill-title">Generate E-Way Bill</h1>
        <p className="ewaybill-subtitle">Fill in the details below to generate your e-way bill</p>
      </div>

      {showSuccess && (
        <div className="ewaybill-success-message">
          <span><AppIcon name="success" /></span>
          <span>E-Way Bill prepared successfully!</span>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="ewaybill-error-message">
          <span><AppIcon name="warning" /></span>
          <div>
            <strong>Please fix the following errors:</strong>
            <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
              {Object.values(errors).filter(e => e).map((error, idx) => (
                <li key={idx} style={{ fontSize: "13px" }}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 1. INVOICE DETAILS */}
      <div className="ewaybill-card">
        <div className="ewaybill-section-title">
          <span><AppIcon name="document" /></span>
          <span>Invoice Details</span>
        </div>

        <div className="ewaybill-form-row">
          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Invoice Number *</label>
            <input 
              type="text" 
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={handleInputChange}
              placeholder="e.g., SAL-2026-0203-001"
              className={`ewaybill-input ${errors.invoiceNumber ? "error" : ""}`}
            />
            {errors.invoiceNumber && <span className="ewaybill-error-text">{errors.invoiceNumber}</span>}
          </div>

          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Invoice Date *</label>
            <input 
              type="date"
              name="invoiceDate"
              value={formData.invoiceDate}
              onChange={handleInputChange}
              className={`ewaybill-input ${errors.invoiceDate ? "error" : ""}`}
            />
            {errors.invoiceDate && <span className="ewaybill-error-text">{errors.invoiceDate}</span>}
          </div>
        </div>

        <div className="ewaybill-form-row">
          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Customer Name *</label>
            <input 
              type="text" 
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              placeholder="ABC Traders"
              className={`ewaybill-input ${errors.customerName ? "error" : ""}`}
            />
            {errors.customerName && <span className="ewaybill-error-text">{errors.customerName}</span>}
          </div>

          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Total Invoice Value (₹) *</label>
            <input 
              type="number" 
              name="totalValue"
              value={formData.totalValue}
              onChange={handleInputChange}
              placeholder="0.00"
              className={`ewaybill-input ${errors.totalValue ? "error" : ""}`}
            />
            {errors.totalValue && <span className="ewaybill-error-text">{errors.totalValue}</span>}
          </div>
        </div>
      </div>

      {/* 2. ADDRESS DETAILS */}
      <div className="ewaybill-card">
        <div className="ewaybill-section-title">
          <span><AppIcon name="address" /></span>
          <span>Address Details</span>
        </div>

        <div className="ewaybill-column-divider">
          <div className="ewaybill-side-section">
            <div className="ewaybill-sub-header">From (Seller) *</div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">GSTIN *</label>
              <input 
                type="text" 
                name="fromGSTIN"
                value={formData.fromGSTIN}
                onChange={handleInputChange}
                placeholder="15-char GSTIN"
                className={`ewaybill-input ${errors.fromGSTIN ? "error" : ""}`}
              />
              {errors.fromGSTIN && <span className="ewaybill-error-text">{errors.fromGSTIN}</span>}
            </div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">Business Name</label>
              <input 
                type="text" 
                name="fromBusiness"
                value={formData.fromBusiness}
                onChange={handleInputChange}
                placeholder="My Business"
                className="ewaybill-input"
              />
            </div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">State *</label>
              <select 
                name="fromState"
                value={formData.fromState}
                onChange={handleInputChange}
                className={`ewaybill-select ${errors.fromState ? "error" : ""}`}
              >
                <option value="">-- Select State --</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Delhi">Delhi</option>
              </select>
              {errors.fromState && <span className="ewaybill-error-text">{errors.fromState}</span>}
            </div>
          </div>

          <div className="ewaybill-side-section">
            <div className="ewaybill-sub-header">To (Buyer) *</div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">GSTIN *</label>
              <input 
                type="text" 
                name="toGSTIN"
                value={formData.toGSTIN}
                onChange={handleInputChange}
                placeholder="15-char GSTIN"
                className={`ewaybill-input ${errors.toGSTIN ? "error" : ""}`}
              />
              {errors.toGSTIN && <span className="ewaybill-error-text">{errors.toGSTIN}</span>}
            </div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">Party Name</label>
              <input 
                type="text" 
                name="toParty"
                value={formData.toParty}
                onChange={handleInputChange}
                placeholder="ABC Traders"
                className="ewaybill-input"
              />
            </div>

            <div className="ewaybill-form-group">
              <label className="ewaybill-label">State *</label>
              <select 
                name="toState"
                value={formData.toState}
                onChange={handleInputChange}
                className={`ewaybill-select ${errors.toState ? "error" : ""}`}
              >
                <option value="">-- Select State --</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Delhi">Delhi</option>
              </select>
              {errors.toState && <span className="ewaybill-error-text">{errors.toState}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* 3. TRANSPORT DETAILS */}
      <div className="ewaybill-card">
        <div className="ewaybill-section-title">
          <span><AppIcon name="ewaybill" /></span>
          <span>Transportation Details</span>
        </div>

        <div className="ewaybill-form-row">
          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Transporter ID</label>
            <input 
              type="text" 
              name="transporterID"
              value={formData.transporterID}
              onChange={handleInputChange}
              placeholder="GSTIN or Enrolment ID (optional)"
              className="ewaybill-input"
            />
          </div>

          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Transporter Name</label>
            <input 
              type="text" 
              name="transporterName"
              value={formData.transporterName}
              onChange={handleInputChange}
              placeholder="Self / Transporter Name"
              className="ewaybill-input"
            />
          </div>
        </div>

        <div className="ewaybill-form-row">
          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Transport Document No {formData.transporterName && "*"}</label>
            <input 
              type="text" 
              name="transportDocNo"
              value={formData.transportDocNo}
              onChange={handleInputChange}
              placeholder="LR / GR / Document No"
              className={`ewaybill-input ${errors.transportDocNo ? "error" : ""}`}
            />
            {errors.transportDocNo && <span className="ewaybill-error-text">{errors.transportDocNo}</span>}
          </div>

          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Document Date</label>
            <input 
              type="date"
              name="transportDocDate"
              value={formData.transportDocDate}
              onChange={handleInputChange}
              className="ewaybill-input"
            />
          </div>
        </div>
      </div>

      {/* 4. VEHICLE DETAILS */}
      <div className="ewaybill-card">
        <div className="ewaybill-section-title">
          <span><AppIcon name="vehicle" /></span>
          <span>Vehicle Details</span>
        </div>

        <div className="ewaybill-form-row">
          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Mode of Transport</label>
            <select value={mode} onChange={(e) => setMode(e.target.value)} className="ewaybill-select">
              <option value="Road">Road</option>
              <option value="Rail">Rail</option>
              <option value="Air">Air</option>
              <option value="Ship">Ship</option>
            </select>
          </div>

          <div className="ewaybill-form-group">
            <label className="ewaybill-label">Approx Distance (KM)</label>
            <input 
              type="number" 
              name="distance"
              value={formData.distance}
              onChange={handleInputChange}
              placeholder="0"
              className={`ewaybill-input ${errors.distance ? "error" : ""}`}
            />
            {errors.distance && <span className="ewaybill-error-text">{errors.distance}</span>}
          </div>
        </div>

        {mode === "Road" && (
          <div className="ewaybill-form-row">
            <div className="ewaybill-form-group">
              <label className="ewaybill-label">Vehicle Number *</label>
              <input 
                type="text" 
                name="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={handleInputChange}
                placeholder="MH12AB1234"
                className={`ewaybill-input ${errors.vehicleNumber ? "error" : ""}`}
              />
              {errors.vehicleNumber && <span className="ewaybill-error-text">{errors.vehicleNumber}</span>}
            </div>
          </div>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div className="ewaybill-button-container">
        <button 
          className="ewaybill-button"
          onClick={handleGenerateEWayBill}
        >
          Prepare E-Way Bill
        </button>
      </div>
    </div>
  );
}

export default EWayBillForm;
