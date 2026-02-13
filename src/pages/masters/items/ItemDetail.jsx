import { useParams, useNavigate } from "react-router-dom";
import AppIcon from "../../../components/common/AppIcon";
import "../../../styles/item-detail.css";

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample data - in a real app, this would come from an API
  const allItems = [
    {
      id: 1,
      name: "Rice",
      description: "Premium basmati rice, long grain",
      sku: "RICE-001",
      type: "Goods",
      unit: "kg",
      minLevel: 10,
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
      description: "Whole wheat flour for cooking and baking",
      sku: "FLOUR-001",
      type: "Goods",
      unit: "kg",
      minLevel: 15,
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
      description: "Professional business consulting and advisory services",
      sku: "CONS-001",
      type: "Service",
      unit: "hour",
      minLevel: 5,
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
      description: "Pure clarified butter, A2 ghee",
      sku: "GHEE-001",
      type: "Goods",
      unit: "litre",
      minLevel: 5,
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
  ];

  const item = allItems.find((i) => i.id === parseInt(id));

  if (!item) {
    return (
      <div>
        <h2 className="page-title">Item Not Found</h2>
        <button className="btn-primary" onClick={() => navigate("/app/items")}>
          Back to Items
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="detail-header">
        <div>
          <button className="btn-back" onClick={() => navigate("/app/items")}>
            <AppIcon name="back" /> Back
          </button>
          <h2 className="page-title">{item.name}</h2>
        </div>
        <button className="btn-edit-top" onClick={() => navigate("/app/items/new")}>
          <AppIcon name="edit" /> Edit
        </button>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <h3 className="section-title">Item Details</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Item Name</label>
              <span>{item.name}</span>
            </div>
            <div className="detail-row">
              <label>SKU</label>
              <span>{item.sku}</span>
            </div>
            <div className="detail-row">
              <label>Description</label>
              <span>{item.description}</span>
            </div>
            <div className="detail-row">
              <label>Item Type</label>
              <span>
                <span
                  className="type-badge"
                  style={{
                    backgroundColor:
                      item.type === "Goods" ? "#e3f2fd" : "#f3e5f5",
                    color: item.type === "Goods" ? "#1976d2" : "#7b1fa2",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    display: "inline-block",
                  }}
                >
                  {item.type}
                </span>
              </span>
            </div>
            <div className="detail-row">
              <label>Unit</label>
              <span>{item.unit}</span>
            </div>
            <div className="detail-row">
              <label>{item.type === "Goods" ? "HSN Code" : "SAC Code"}</label>
              <span>{item.type === "Goods" ? item.hsnCode : item.sacCode}</span>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="detail-section">
          <h3 className="section-title">GST & Pricing</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>GST Rate (%)</label>
              <span>{item.gstPercentage}%</span>
            </div>
            <div className="detail-row">
              <label>Cost Price</label>
              <span>₹{item.costPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="detail-row">
              <label>Purchase Price</label>
              <span>₹{item.purchasePrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="detail-row">
              <label>Cost Value Price</label>
              <span>₹{item.costValuePrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="detail-row">
              <label>Min. Sales Price</label>
              <span>₹{item.minSalesPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="detail-row">
              <label>MRP</label>
              <span>₹{item.mrp.toLocaleString('en-IN')}</span>
            </div>
            <div className="detail-row">
              <label>Selling Price</label>
              <span>₹{item.sellingPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="detail-section">
          <h3 className="section-title">Discounts</h3>
          <div className="detail-grid">
            <div className="detail-row">
              <label>Sales Discount</label>
              <span>{item.salesDiscount}%</span>
            </div>
            <div className="detail-row">
              <label>Purchase Discount</label>
              <span>{item.purchaseDiscount}%</span>
            </div>
          </div>
        </div>

        {item.openingStock !== null && (
          <>
            <div className="divider"></div>
            <div className="detail-section">
              <h3 className="section-title">Stock Information</h3>
              <div className="detail-grid">
                <div className="detail-row">
                  <label>Opening Stock</label>
                  <span>{item.openingStock} {item.unit}</span>
                </div>
                <div className="detail-row">
                  <label>Minimum Level</label>
                  <span>{item.minLevel} {item.unit}</span>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="divider"></div>

        <div className="detail-section">
          <div className="detail-grid">
            <div className="detail-row">
              <label>Last Updated</label>
              <span>
                {new Date(item.lastUpdated).toLocaleDateString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
