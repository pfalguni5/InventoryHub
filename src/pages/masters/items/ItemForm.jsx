import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../../styles/item-form.css";

function ItemForm() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const formContainerRef = useRef(null);
  
  const [itemType, setItemType] = useState("Goods");
  const [gstEnabled] = useState(true);
  const [stockEnabled] = useState(true);
  const [selectedAction, setSelectedAction] = useState("Add");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleActionSelect = (action) => {
    setSelectedAction(action);
    setDropdownOpen(false);
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (selectedAction === "Add") {
        // Save and navigate to items list
        navigate("/app/items");
      } else if (selectedAction === "Add & New") {
        // Save and reset form
        e.target.reset();
        setItemType("Goods");
        setSelectedAction("Add");
        // Scroll to top to show the form header
        if (formContainerRef.current) {
          formContainerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } catch (error) {
      console.error("Error saving item:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="item-form-container" ref={formContainerRef}>

      <div className="item-form-header">
        <h2 className="item-form-title">Add Item</h2>
        <p className="item-form-subtitle">Create a new product or service item</p>
      </div>

      <form className="card item-form-card" onSubmit={handleSaveItem}>
        <div className="item-form-grid">
          {/* Item Name */}
          <div className="form-group">
            <label>Item Name</label>
            <input type="text" placeholder="Enter item name" />
          </div>

          {/* Item Type */}
          <div className="form-group">
            <label>Item Type</label>
            <select onChange={(e) => setItemType(e.target.value)}>
              <option>Goods</option>
              <option>Service</option>
            </select>
          </div>

          {/* Unit */}
          <div className="form-group">
            <label>Unit</label>
            <select>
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

        </div>

        {/* Description */}
        <div className="form-group" style={{ marginTop: "16px" }}>
          <label>Description</label>
          <textarea rows="3" placeholder="Enter item description" />
        </div>

        {/* SKU */}
        <div className="form-group">
          <label>SKU</label>
          <input type="text" placeholder="Enter SKU code" />
        </div>

        <div style={{ borderBottom: "1px solid #e0e0e0", margin: "24px 0" }}></div>

        {/* GST Section */}
        {gstEnabled && (
          <>
            <h4>GST Details</h4>

            <div className="item-form-grid" style={{ marginTop: "12px" }}>
              <div className="form-group">
                <label>{itemType === "Goods" ? "HSN Code" : "SAC Code"}</label>
                <input placeholder={itemType === "Goods" ? "Enter HSN code" : "Enter SAC code"} />
              </div>

              <div className="form-group">
                <label>GST Rate (%)</label>
                <input type="number" placeholder="Enter GST rate (e.g., 18)" />
              </div>
            </div>
            
            <div style={{ borderBottom: "1px solid #e0e0e0", margin: "20px 0" }}></div>
          </>
        )}

        {/* Pricing */}
        <h4>Pricing</h4>

        <div className="item-form-grid" style={{ marginTop: "12px" }}>
          <div className="form-group">
            <label>Price (Cost per Item)</label>
            <input type="number" placeholder="Cost per item" />
          </div>

          <div className="form-group">
            <label>MRP</label>
            <input type="number" placeholder="Maximum Retail Price" />
          </div>

          <div className="form-group">
            <label>Selling Price</label>
            <input type="number" placeholder="Sale price per unit" />
          </div>

          <div className="form-group pricing-row2">
            <label>Purchase Price</label>
            <input type="number" placeholder="Cost price per unit" />
          </div>

          <div className="form-group pricing-row2">
            <label>Min. Sales Price (Excl. Taxes)</label>
            <input type="number" placeholder="Minimum selling price without taxes" />
          </div>

          <div className="form-group pricing-row2">
            <label>Cost Value Price</label>
            <input type="number" placeholder="Standard cost price" />
          </div>
        </div>

        <div style={{ borderBottom: "1px solid #e0e0e0", margin: "20px 0" }}></div>

        {/* Discount Section */}
        <h4>Discount</h4>

        <div className="item-form-grid" style={{ marginTop: "12px" }}>
          <div className="form-group">
            <label>Sales Discount</label>
            <input type="number" placeholder="Enter sales discount %" />
          </div>

          <div className="form-group">
            <label>Purchase Discount</label>
            <input type="number" placeholder="Enter purchase discount %" />
          </div>
        </div>

        <div style={{ borderBottom: "1px solid #e0e0e0", margin: "20px 0" }}></div>

        {/* Stock Section */}
        {itemType === "Goods" && stockEnabled && (
          <>
            <h4>Stock Details</h4>
            <div className="item-form-grid" style={{ marginTop: "12px" }}>
              <div className="form-group">
                <label>Opening Stock</label>
                <input type="number" placeholder="Enter opening stock quantity" />
              </div>

              <div className="form-group">
                <label>Min Level</label>
                <input type="number" placeholder="Enter minimum stock level" />
              </div>
            </div>
          </>
        )}

        {/* Split Button Dropdown */}
        <div className="split-button-wrapper" ref={dropdownRef}>
          <button
            type="submit"
            className="split-button-main"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : selectedAction}
          </button>
          <button
            type="button"
            className="split-button-arrow"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            disabled={isLoading}
            aria-label="Toggle action menu"
          >
            ▼
          </button>

          {dropdownOpen && (
            <div className="split-button-dropdown">
              <button
                type="button"
                className={`dropdown-item ${selectedAction === "Add" ? "active" : ""}`}
                onClick={() => handleActionSelect("Add")}
              >
                Add
              </button>
              <button
                type="button"
                className={`dropdown-item ${selectedAction === "Add & New" ? "active" : ""}`}
                onClick={() => handleActionSelect("Add & New")}
              >
                Add & New
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default ItemForm;
