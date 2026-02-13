import { useParams, useNavigate } from "react-router-dom";
import AppIcon from "../../../components/common/AppIcon";
import "../../../styles/item-detail.css";

function PartyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - In a real app, this would come from an API call
  const allParties = [
    {
      id: 1,
      name: "ABC Traders",
      type: "Customer",
      gstin: "27ABCDE1234F1Z5",
      phone: "9876543210",
      email: "abc@traders.com",
      addressLine1: "123 Commerce Street",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India",
    },
    {
      id: 2,
      name: "XYZ Suppliers",
      type: "Supplier",
      gstin: "18ABCDE5678G1Z9",
      phone: "9123456789",
      email: "xyz@suppliers.com",
      addressLine1: "456 Trade Road",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India",
    },
    {
      id: 3,
      name: "Global Imports",
      type: "Supplier",
      gstin: "29HIJKL9012M1Z3",
      phone: "9234567890",
      email: "global@imports.com",
      addressLine1: "789 Import Plaza",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
      country: "India",
    },
    {
      id: 4,
      name: "Retail Hub",
      type: "Customer",
      gstin: "33MNOPQ3456R1Z7",
      phone: "9345678901",
      email: "retail@hub.com",
      addressLine1: "321 Retail Complex",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      country: "India",
    },
    {
      id: 5,
      name: "Wholesale Express",
      type: "Supplier",
      gstin: "06STUVW6789X1Z5",
      phone: "9456789012",
      email: "wholesale@express.com",
      addressLine1: "654 Wholesale Hub",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380001",
      country: "India",
    },
  ];

  const party = allParties.find((p) => p.id === parseInt(id));

  if (!party) {
    return (
      <div>
        <h2 className="page-title">Party Not Found</h2>
        <button className="btn-primary" onClick={() => navigate("/app/parties")}>
          Back to Parties
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="detail-header">
        <div>
          <button className="btn-back" onClick={() => navigate("/app/parties")}>
            <AppIcon name="back" /> Back
          </button>
          <h2 className="page-title">{party.name}</h2>
        </div>
        <button className="btn-edit-top" onClick={() => navigate(`/app/parties/edit/${party.id}`)}>
          <AppIcon name="edit" /> Edit
        </button>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <h3 className="section-title">Party Details</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Party Name</label>
              <span>{party.name}</span>
            </div>
            <div className="detail-row">
              <label>Party Type</label>
              <span>
                <span
                  className="type-badge"
                  style={{
                    backgroundColor:
                      party.type === "Customer" ? "#e3f2fd" : "#f3e5f5",
                    color: party.type === "Customer" ? "#1976d2" : "#7b1fa2",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    display: "inline-block",
                  }}
                >
                  {party.type}
                </span>
              </span>
            </div>
            <div className="detail-row">
              <label>GSTIN</label>
              <span>{party.gstin || "N/A"}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">Contact Details</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Phone</label>
              <span>{party.phone || "N/A"}</span>
            </div>
            <div className="detail-row">
              <label>Email</label>
              <span>{party.email || "N/A"}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">Address</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Address Line</label>
              <span>{party.addressLine1 || "N/A"}</span>
            </div>
            <div className="detail-row">
              <label>City</label>
              <span>{party.city || "N/A"}</span>
            </div>
            <div className="detail-row">
              <label>State</label>
              <span>{party.state || "N/A"}</span>
            </div>
            <div className="detail-row">
              <label>Pincode</label>
              <span>{party.pincode || "N/A"}</span>
            </div>
            <div className="detail-row">
              <label>Country</label>
              <span>{party.country || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PartyDetail;
