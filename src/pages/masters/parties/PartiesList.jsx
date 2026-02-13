import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../styles/global.css";

function PartiesList() {
  const navigate = useNavigate();
  const [parties] = useState([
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
  ]);

  const handleRowClick = (id) => {
    navigate(`/app/parties/${id}`);
  };

  return (
    <div>
      <h2>Parties</h2>
      <button className="btn-new" style={{ marginTop: "15px", marginBottom: "20px" }} onClick={() => navigate("/app/parties/new")}>
        + Add New Party
      </button>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Party Name</th>
              <th>Type</th>
              <th>City</th>
              <th>Pincode</th>
            </tr>
          </thead>
          <tbody>
            {parties.map((party) => (
              <tr 
                key={party.id}
                onClick={() => handleRowClick(party.id)}
                style={{ cursor: "pointer" }}
              >
                <td>{party.name}</td>
                <td>
                  <span
                    className="type-badge"
                    style={{
                      backgroundColor:
                        party.type === "Customer" ? "#e3f2fd" : "#f3e5f5",
                      color: party.type === "Customer" ? "#1976d2" : "#7b1fa2",
                    }}
                  >
                    {party.type}
                  </span>
                </td>
                <td>{party.city}</td>
                <td>{party.pincode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PartiesList;
