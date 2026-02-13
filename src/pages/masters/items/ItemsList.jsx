import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ItemsList() {
  const navigate = useNavigate();

  const [items] = useState([
    {
      id: 1,
      name: "Rice",
      type: "Goods",
      unit: "kg",
      hsnCode: "1001",
      gstPercentage: 5,
      costPrice: 40,
      mrp: 55,
      sellingPrice: 50,
      purchasePrice: 38,
      minSalesPrice: 48,
      costValuePrice: 40,
      salesDiscount: 5,
      purchaseDiscount: 2,
      openingStock: 100,
      lastUpdated: "2026-02-03",
    },
    {
      id: 2,
      name: "Wheat Flour",
      type: "Goods",
      unit: "kg",
      hsnCode: "1001",
      gstPercentage: 5,
      costPrice: 30,
      mrp: 40,
      sellingPrice: 35,
      purchasePrice: 28,
      minSalesPrice: 33,
      costValuePrice: 30,
      salesDiscount: 3,
      purchaseDiscount: 1,
      openingStock: 80,
      lastUpdated: "2026-02-02",
    },
    {
      id: 3,
      name: "Consulting Services",
      type: "Service",
      unit: "hour",
      sacCode: "9989",
      gstPercentage: 18,
      costPrice: 400,
      mrp: 600,
      sellingPrice: 500,
      purchasePrice: 400,
      minSalesPrice: 480,
      costValuePrice: 400,
      salesDiscount: 10,
      purchaseDiscount: 0,
      openingStock: null,
      lastUpdated: "2026-02-01",
    },
    {
      id: 4,
      name: "Ghee",
      type: "Goods",
      unit: "litre",
      hsnCode: "1001",
      gstPercentage: 5,
      costPrice: 700,
      mrp: 900,
      sellingPrice: 800,
      purchasePrice: 680,
      minSalesPrice: 780,
      costValuePrice: 700,
      salesDiscount: 5,
      purchaseDiscount: 2,
      openingStock: 40,
      lastUpdated: "2026-02-03",
    },
  ]);

  return (
    <div>
      <h2 className="page-title">Items Master</h2>

      <div className="list-header">
        <button className="btn-new" onClick={() => navigate("/app/items/new")}>
          + Add New Item
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Type</th>
              <th>GST %</th>
              <th>Price (₹)</th>
              <th>Last Updated</th>
            </tr>
          </thead>

          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr 
                  key={item.id}
                  onClick={() => navigate(`/app/items/${item.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <td className="item-name">{item.name}</td>
                  <td>
                    <span
                      className="type-badge"
                      style={{
                        backgroundColor:
                          item.type === "Goods" ? "#e3f2fd" : "#f3e5f5",
                        color: item.type === "Goods" ? "#1976d2" : "#7b1fa2",
                      }}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="center">{item.gstPercentage}%</td>
                  <td className="price">{item.sellingPrice}</td>
                  <td className="date">
                    {new Date(item.lastUpdated).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No items found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ItemsList;
